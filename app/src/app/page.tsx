"use client";

import { StartScanBlock } from "@/components/AnalyseBlock/StartScanBlock";
import { LastBlockTable } from "@/components/Transaction/LastBlockTable";
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-4">
      <StartScanBlock />
      <div className="grid grid-cols-6 gap-x-4">
        <div className="col-span-6">
          <div className="flex flex-row justify-between items-center">
            <h1 className="font-semibold text-2xl">Last Block Processed</h1>
            <Link href="/blocks" className="text-sm font-semibold">
              Show more
            </Link>
          </div>
          <LastBlockTable />
        </div>
      </div>
    </div>
  );
}
