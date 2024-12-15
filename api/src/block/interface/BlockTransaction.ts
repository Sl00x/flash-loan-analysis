import { BigNumber } from 'alchemy-sdk';

export enum ScoringEnum {
  NO_SUSPICIOUS = 0,
  SUSPICIOUS = 2,
  DANGEROUS = 4,
  CRITICAL = 6,
}

export default interface BlockTransaction {
  hash: string;
  type: number;
  blockHash: string;
  blockNumber: number;
  transactionIndex: number;
  confirmations: number;
  from: string;
  to: string;
  gasPrice: BigNumber;
  maxPriorityFeePerGas: BigNumber;
  maxFeePerGas: BigNumber;
  gasLimit: BigNumber;
  value: BigNumber;
  nonce: number;
  data: string;
  r: string;
  s: string;
  v: number;
  chainId: number;
}
