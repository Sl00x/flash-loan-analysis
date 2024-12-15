"use client";
import { useGetTransactionAnalysedQuery } from "@/features/api/root-api";
import { getColorFromPercentage } from "@/utils/color";
import { Card } from "@material-tailwind/react";
import { RiExternalLinkLine } from "@remixicon/react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function DetailsTransaction() {
  const params = useParams();
  const { data: transaction } = useGetTransactionAnalysedQuery(
    params.id as string,
    {
      skip: !params.id,
    }
  );
  if (!params.id || !transaction) return;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-6 gap-4">
        <div className="col-span-2">
          <Card className="flex flex-col justify-center items-center p-4 space-y-4 w-full">
            <div style={{ width: 200, height: 200 }}>
              <CircularProgressbar
                value={(transaction.attack.score / 6) * 100}
                text={`${((transaction.attack.score / 6) * 100).toFixed(2)}%`}
                styles={buildStyles({
                  rotation: 0.75,
                  strokeLinecap: "butt",
                  textSize: "16px",
                  pathTransitionDuration: 0.5,
                  pathColor: getColorFromPercentage(
                    (transaction.attack.score / 6) * 100
                  ),
                  textColor: "black",
                  trailColor: "white",
                  backgroundColor: "rgba(0,0,0,0.1)",
                })}
                background
                backgroundPadding={2}
              />
            </div>
            <div className="w-full flex flex-col space-y-2 items-center">
              <span className="uppercase font-semibold">
                Severity: {transaction.attack.severity}
              </span>
              <div className="w-full h-[1px] bg-black/5" />
              <div className="flex justify-between px-4 items-center w-full">
                <span className="font-semibold">Logs Scoring</span>
                <span className="uppercase text-black/50">
                  {transaction.attack.scoring.logs}
                </span>
              </div>
              <div className="w-full h-[1px] bg-black/5" />
              <div className="flex justify-between px-4 items-center w-full">
                <span className="font-semibold">Events Scoring</span>
                <span className="uppercase text-black/50">
                  {transaction.attack.scoring.events}
                </span>
              </div>
              <div className="w-full h-[1px] bg-black/5" />
              <div className="flex justify-between px-4 items-center w-full">
                <span className="font-semibold">Transfer Scoring</span>
                <span className="uppercase text-black/50">
                  {transaction.attack.scoring.transfers}
                </span>
              </div>
              <div className="w-full h-[1px] bg-black/5" />
              <div className="flex justify-between px-4 items-center w-full">
                <span className="font-semibold">Total Scoring</span>
                <span className="uppercase text-black/50">
                  {transaction.attack.score}
                </span>
              </div>
            </div>
          </Card>
        </div>
        <div className="col-span-4">
          <Card className="flex flex-colp-4 space-y-4 p-6 w-full">
            <h1 className="text-2xl">Details of analyse</h1>
            <div className="w-full h-[1px] bg-black/5" />
            <div className="flex justify-between px-4 items-center w-full">
              <span className="font-semibold text-xs">Transaction Hash</span>
              <div className="uppercase text-black/50 text-xs flex space-x-4">
                {transaction.attack.txHash}
                <Link
                  href={`https://etherscan.io/tx/${transaction.attack.txHash}`}
                  target="_blank"
                >
                  <RiExternalLinkLine
                    size={14}
                    className="cursor-pointer hover:text-opacity-50"
                  />
                </Link>
              </div>
            </div>
            <div className="w-full h-[1px] bg-black/5" />
            <div className="flex justify-between px-4 items-center w-full">
              <span className="font-semibold text-xs">Attack Detection</span>

              {transaction.isAttack ? (
                <span className="bg-red-100 border border-red-400 text-red-800 text-sm px-2 rounded-full">
                  Attack Detected
                </span>
              ) : (
                <span className="bg-green-100 border border-green-400 text-green-800 text-sm px-2 rounded-full">
                  Potentially Safe
                </span>
              )}
            </div>
            <div className="w-full h-[1px] bg-black/5" />
            <div className="flex justify-between px-4 items-center w-full">
              <span className="font-semibold text-xs">
                Flash Loan Detection
              </span>

              {transaction.attack.isFlashLoan ? (
                <span className="bg-blue-100 border border-blue-400 text-blue-800 text-sm px-2 rounded-full">
                  Flash Loan
                </span>
              ) : (
                <span className="bg-gray-100 border border-gray-400 text-gray-800 text-sm px-2 rounded-full">
                  Other
                </span>
              )}
            </div>
            <div className="w-full h-[1px] bg-black/5" />
            <div className="flex justify-between px-4 items-center w-full">
              <span className="font-semibold text-xs">From Block</span>
              <div className="uppercase text-black/50 text-xs flex space-x-4">
                {transaction.blockNumber}
                <Link
                  href={`https://etherscan.io/block/${transaction.blockNumber}`}
                  target="_blank"
                >
                  <RiExternalLinkLine
                    size={14}
                    className="cursor-pointer hover:text-opacity-50"
                  />
                </Link>
              </div>
            </div>
            <div className="w-full h-[1px] bg-black/5" />
            <div className="flex justify-between px-4 items-center w-full">
              <span className="font-semibold text-xs">Chain ID</span>
              <span className="uppercase text-black/50 text-xs">
                {transaction.attack.chainId}
              </span>
            </div>
            <div className="w-full h-[1px] bg-black/5" />
            <div className="flex justify-between px-4 items-center w-full">
              <span className="font-semibold text-xs">Amount Lost (ETH)</span>
              <span className="uppercase text-black/50 text-xs">
                {transaction.attack.lostEth}
              </span>
            </div>
            <div className="w-full h-[1px] bg-black/5" />
            <div className="flex justify-between px-4 items-center w-full">
              <span className="font-semibold text-xs">Amount Lost (USD)</span>
              <span className="uppercase text-black/50 text-xs">
                $ {parseFloat(transaction.attack.amountLostUSD).toFixed(2)}
              </span>
            </div>
            <div className="w-full h-[1px] bg-black/5" />
            <div className="flex justify-between px-4 items-center w-full">
              <span className="font-semibold text-xs">Attacker Address</span>
              <div className="uppercase text-black/50 text-xs flex space-x-4">
                {transaction.attack.attackerAddress}
                <Link
                  href={`https://etherscan.io/address/${transaction.attack.attackerAddress}`}
                  target="_blank"
                >
                  <RiExternalLinkLine
                    size={14}
                    className="cursor-pointer hover:text-opacity-50"
                  />
                </Link>
              </div>
            </div>
            <div className="w-full h-[1px] bg-black/5" />
            <div className="flex justify-between px-4 items-center w-full">
              <span className="font-semibold text-xs">Victim Address</span>
              <div className="uppercase text-black/50 text-xs flex space-x-4">
                {transaction.attack.victimAddress}
                <Link
                  href={`https://etherscan.io/address/${transaction.attack.victimAddress}`}
                  target="_blank"
                >
                  <RiExternalLinkLine
                    size={14}
                    className="cursor-pointer hover:text-opacity-50"
                  />
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
