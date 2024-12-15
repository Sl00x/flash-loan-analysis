"use client";

import { TransactionCard } from "@/components/Transaction/TransactionCard";
import { useGetLastFiveQuery } from "@/features/api/root-api";

export const TransactionCardList = () => {
  const { data: transactions } = useGetLastFiveQuery();
  if (!transactions) return;
  return (
    <>
      {transactions.map((transaction) => (
        <TransactionCard key={transaction.id} transaction={transaction} />
      ))}
    </>
  );
};
