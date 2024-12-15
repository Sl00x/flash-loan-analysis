"use client";

import TransactionBlockInput from "@/components/AnalyseBlock/TransactionBlockInput";
import { useStartAnalyseMutation } from "@/features/api/root-api";
import { RiScan2Line } from "@remixicon/react";
import { useState } from "react";

export const StartScanBlock = () => {
  const [startAnalayse, { isLoading }] = useStartAnalyseMutation();
  const [data, setData] = useState("");
  return (
    <div className="w-full bg-white border border-black/10 shadow-sm rounded-lg p-10 flex flex-col items-center justify-center space-y-4">
      <span className="p-4 rounded-xl bg-gradient-to-tr from-black to-gray-900 shadow-sm">
        <RiScan2Line size={64} className="text-white" />
      </span>
      <hr />
      <h1 className="text-black/70 text-2xl font-semibold">Flash Loan Scan</h1>
      <TransactionBlockInput
        value={data}
        onChange={(e) => setData(e.target.value)}
        onClick={() => {
          if (data.length <= 0) return;
          if (data.includes("0x")) {
            startAnalayse({ transactionHash: data });
          } else {
            startAnalayse({ blockNumber: parseInt(data) });
          }
        }}
        loading={isLoading}
      />
      {isLoading && (
        <span>{"En cours d'analyse cela pe prend quelque minutes..."}</span>
      )}
    </div>
  );
};
