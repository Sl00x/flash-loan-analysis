export interface Transaction {
  id: string;
  created_at: string;
  hash: string;
  blockNumber: number;
  from: string;
  to: string;
  value: string;
}

export interface TransactionAnalysed {
  id: string;
  created_at: string;
  blockNumber: number;
  isAttack: boolean;
  attack: AttackObject;
}

export interface AttackObject {
  txHash: string;
  chainId: number;
  score: number;
  scoring: {
    logs: number;
    events: number;
    transfers: number;
  };
  attackerAddress: string;
  isFlashLoan: boolean;
  attackTime: number;
  victimAddress: string;
  lostEth: string;
  amountLostUSD: string;
  severity: string;
}
