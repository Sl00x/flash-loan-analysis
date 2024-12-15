import { HttpException, Inject, Injectable, Logger } from '@nestjs/common';
import {
  Alchemy,
  BigNumber,
  Network,
  TokenAddressRequest,
  Utils,
} from 'alchemy-sdk';
import { ethers } from 'ethers';
import { ScoringEnum } from 'src/block/interface/BlockTransaction';
import { EtherService } from 'src/ether/ether.service';
import { Tables } from 'src/schema/database.types';
import { TransactionService } from 'src/transaction/transaction.service';
import {
  getScoreLevel,
  getSeverityFromScore,
} from 'src/utils/severityScore.util';

@Injectable()
export class BlockService {
  private readonly logger = new Logger(BlockService.name);

  constructor(
    private readonly etherService: EtherService,
    @Inject('ALCHEMY_CLIENT') private readonly alchemy: Alchemy,
    private readonly transactionService: TransactionService,
  ) {}

  async getTokenPrice(address: TokenAddressRequest) {
    this.logger.debug(
      `Fetching Token price for address: ${JSON.stringify(address)}`,
    );
    try {
      const response = await this.alchemy.prices.getTokenPriceByAddress([
        address,
      ]);
      this.logger.debug(
        `Fetched Token price: ${response.data[0].prices[0].value}`,
      );
      return response.data[0].prices[0].value;
    } catch (error) {
      this.logger.error(`Failed to fetch Token price: ${error.message}`);
      throw new Error('Unable to fetch Token price');
    }
  }

  async getLogsScoring(transactionHash: string): Promise<ScoringEnum> {
    try {
      const receipt =
        await this.alchemy.core.getTransactionReceipt(transactionHash);
      if (!receipt) throw new HttpException('Receipt not found !', 404);
      const logCount = receipt.logs.length;
      return getScoreLevel(logCount, [
        parseInt(process.env.MIN_THRESHOLD_LOGS_COUNT),
        parseInt(process.env.MED_THRESHOLD_LOGS_COUNT),
        parseInt(process.env.MAX_THRESHOLD_LOGS_COUNT),
      ]);
    } catch (error) {
      this.logger.warn(`Failed to fetch transaction logs: ${error.message}`);
      return ScoringEnum.NO_SUSPICIOUS;
    }
  }

  async getTransferScoring(transactionHash: string): Promise<ScoringEnum> {
    try {
      const receipt =
        await this.alchemy.core.getTransactionReceipt(transactionHash);
      const firstLog = receipt.logs[0];
      const tokenPrice = parseFloat(
        await this.getTokenPrice({
          address: firstLog.address,
          network: Network.ETH_MAINNET,
        }),
      );
      const valueTransferred =
        parseFloat(ethers.formatEther(BigInt(firstLog.data))) * tokenPrice;

      this.logger.debug(`Value transferred: ${valueTransferred}`);

      return getScoreLevel(valueTransferred, [
        parseInt(process.env.MIN_THRESHOLD_TRANSFER),
        parseInt(process.env.MED_THRESHOLD_TRANSFER),
        parseInt(process.env.MAX_THRESHOLD_TRANSFER),
      ]);
    } catch (error) {
      this.logger.warn(`Failed to evaluate transfer scoring: ${error.message}`);
      return ScoringEnum.NO_SUSPICIOUS;
    }
  }

  async getEventScoring(transactionHash: string): Promise<ScoringEnum> {
    try {
      const signatureToCheck = [
        Utils.id('Transfer(address,address,uint256)'),
        Utils.id('FlashLoan(address,address,address,uint256,uint256,uint16)'),
        Utils.id(
          'ReserveDataUpdated(address,uint256,uint256,uint256,uint256,uint256)',
        ),
        Utils.id(
          'AssetStatus(address,uint256,uint256,uint96,uint256,uint256,int96,uint256)',
        ),
        Utils.id('Borrow(address,address,uint256)'),
        Utils.id('Repay(address,address,uint256)'),
        Utils.id('EnterMarket(address,address)'),
        Utils.id(
          'RequestLiquidate(address,address,address,address,uint256,uint256)',
        ),
        Utils.id('RequestDonate(address,uint256)'),
        Utils.id('RequestRepay(address,uint256)'),
      ];
      const receipt =
        await this.alchemy.core.getTransactionReceipt(transactionHash);
      if (!receipt) throw new HttpException('Receipt not found !', 404);
      const criticalEvents = receipt.logs.filter((log) =>
        signatureToCheck.includes(log.topics[0]),
      );
      return getScoreLevel(criticalEvents.length, [
        parseInt(process.env.MIN_THRESHOLD_EVENTS),
        parseInt(process.env.MED_THRESHOLD_EVENTS),
        parseInt(process.env.MAX_THRESHOLD_EVENTS),
      ]);
    } catch (error) {
      this.logger.warn(`Failed to evaluate event scoring: ${error.message}`);
      return ScoringEnum.NO_SUSPICIOUS;
    }
  }

  async isContractVerifyFromTransaction(hash: string): Promise<ScoringEnum> {
    try {
      const transaction = await this.alchemy.core.getTransaction(hash);
      if (!transaction) throw new HttpException('Transaction not found !', 404);
      const isVerified = await this.etherService.isContractVerified(
        transaction.to,
      );
      return isVerified ? ScoringEnum.NO_SUSPICIOUS : ScoringEnum.CRITICAL;
    } catch (error) {
      this.logger.warn(`Failed to get contract code ${error.message}`);
      return ScoringEnum.NO_SUSPICIOUS;
    }
  }

  async calculateLoss(txHash: string): Promise<string> {
    try {
      const tx = await this.alchemy.core.getTransaction(txHash);
      const receipt = await this.alchemy.core.getTransactionReceipt(txHash);
      if (!tx || !receipt) {
        throw new HttpException('Transaction or receipt not found !', 404);
      }
      const attacker = tx.from;
      let totalLossETH = BigNumber.from(0);
      const tokenLosses: { [key: string]: string } = {};
      for (const log of receipt.logs) {
        const isTransferEvent =
          log.topics[0] === Utils.id('Transfer(address,address,uint256)');
        if (isTransferEvent) {
          const from = `0x${log.topics[1].slice(26)}`;
          const value = BigNumber.from(log.data);
          if (from.toLowerCase() === attacker.toLowerCase()) {
            const tokenAddress = log.address;
            tokenLosses[tokenAddress] = (
              tokenLosses[tokenAddress] || BigNumber.from(0).add(value)
            ).toString();
          }
        }
      }
      const exploiterBalanceBefore = await this.alchemy.core.getBalance(
        attacker,
        tx.blockNumber - 1,
      );
      const exploiterBalanceAfter = await this.alchemy.core.getBalance(
        attacker,
        tx.blockNumber,
      );
      totalLossETH = exploiterBalanceBefore.sub(exploiterBalanceAfter);

      return Utils.formatEther(totalLossETH);
    } catch (error) {
      this.logger.warn('Fail during analyse of this transaction :', error);
      throw error;
    }
  }

  async analyseTransaction(transaction: string): Promise<void> {
    const txAlreadyDone = await this.transactionService.find(
      'hash',
      transaction,
    );
    if (txAlreadyDone.length > 0) return;
    this.logger.debug(`Starting analysis for tranaction: ${transaction}`);
    try {
      this.logger.debug(`Analyzing transaction: ${transaction}`);
      const detailTransaction =
        await this.alchemy.core.getTransaction(transaction);
      await this.transactionService.create({
        from: detailTransaction.from,
        to: detailTransaction.to,
        hash: detailTransaction.hash,
        value: detailTransaction.value.toString(),
        blockNumber: detailTransaction.blockNumber,
      });

      const scoring = {
        logs: await this.getLogsScoring(transaction),
        events: await this.getEventScoring(transaction),
        transfers: await this.getTransferScoring(transaction),
      };
      const lossAmountEth = await this.calculateLoss(transaction);
      const score = Math.round(
        (scoring.logs + scoring.events + scoring.transfers) /
          Object.keys(scoring).length,
      );
      const ethPrice = await this.alchemy.prices.getTokenPriceBySymbol(['eth']);
      this.transactionService.createTransactionAnalysed({
        attack: {
          txHash: detailTransaction.hash,
          chainId: detailTransaction.chainId,
          score: score,
          scoring,
          attackerAddress: detailTransaction.from,
          isFlashLoan: scoring.events > ScoringEnum.DANGEROUS + 0.5,
          attackTime: detailTransaction.timestamp || 0,
          victimAddress: detailTransaction.to,
          lostEth: `${lossAmountEth} ETH`,
          amountLostUSD: `${parseFloat(lossAmountEth) * parseFloat(ethPrice.data[0].prices[0].value)}`,
          severity: getSeverityFromScore(score),
        },
        blockNumber: detailTransaction.blockNumber,
        isAttack: score > parseInt(process.env.THRESHOLD_ATTACK),
      });
      this.logger.log(
        `Transaction ${transaction}: Scoring = ${scoring}, Total Score = ${score.toFixed(2)}`,
      );
    } catch (error) {
      this.logger.error(
        `Failed to analyze transaction ${transaction}: ${error.message}`,
      );
    }
  }

  async analyseBlock(blockNumber: number): Promise<void> {
    this.logger.debug(`Starting analysis for block number: ${blockNumber}`);
    try {
      const block = await this.alchemy.core.getBlock(blockNumber);
      this.logger.debug(`Fetched block data: ${JSON.stringify(block)}`);

      for (const transaction of block.transactions) {
        this.logger.debug(
          `Fetched trasaction data: ${JSON.stringify(transaction)}`,
        );
        await this.analyseTransaction(transaction);
      }
    } catch (error) {
      this.logger.error(
        `Failed to analyze block ${blockNumber}: ${error.message}`,
      );
    }
  }

  find(blockNumber: number): Promise<Tables<'transaction'>[]> {
    return this.transactionService.find('blockNumber', blockNumber);
  }
}
