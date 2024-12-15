"use client";

import { StartScanBlock } from "@/components/AnalyseBlock/StartScanBlock";
import { TransactionAnalysedTable } from "@/components/Transaction/TransactionAnalysedTable";
import { TransactionCardList } from "@/components/Transaction/TransactionCardList";
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-4">
      <StartScanBlock />
      <div className="grid grid-cols-6 gap-x-4">
        <div className="col-span-4">
          <div className="flex flex-row justify-between items-center">
            <h1 className="font-semibold text-2xl">
              Last Analysed transactions
            </h1>
            <Link href="/transactions" className="text-sm font-semibold">
              Show more
            </Link>
          </div>
          <TransactionAnalysedTable />
        </div>
        <div className="col-span-2 space-y-2">
          <h1 className="font-semibold text-2xl">Last transactions</h1>
          <TransactionCardList />
        </div>
      </div>
    </div>
  );
}
