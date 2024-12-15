import { Transaction } from "@/interfaces/Transaction";

export interface Block {
  id: string;
  created_at: string;
  number: number;
  transaction_count: number;
  transactions: Transaction[];
}
