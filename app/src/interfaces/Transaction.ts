export interface Transaction {
  id: string;
  txHash: string;
  chainId: number;
  details: TransactionDetails;
  isAttack: boolean;
  severity: string;
}

export interface TransactionDetails {
  score: number;
  scoring: TransactionDetailsScoring;
  attackTime: number;
  isFlashLoan: boolean;
  amountLostUSD: string;
  lostEth: string;
  victimAddress: string;
  attackerAddress: string;
}

export interface TransactionDetailsScoring {
  logs: number;
  events: number;
  transfers: number;
}
