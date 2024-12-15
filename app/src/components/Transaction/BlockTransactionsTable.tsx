"use client";
import { ScoreProgressBar } from "@/components/Transaction/ProgressBar";
import { useGetAllTransactionFromBlockQuery } from "@/features/api/root-api";
import { truncateString } from "@/utils/text-format";
import { Button, Typography } from "@material-tailwind/react";
import { useRouter } from "next/navigation";

const TABLE_HEAD = [
  "",
  "Chain",
  "Score",
  "Severity",
  "Flash Loan Detection",
  "Attack Detection",
  "Details",
];

interface Props {
  id: string;
}
export const BlockTransactionsTable = (props: Props) => {
  const { data: transactions } = useGetAllTransactionFromBlockQuery(props.id, {
    skip: !props.id,
  });
  const router = useRouter();
  if (!transactions) return;
  return (
    <table className="w-full min-w-max table-auto text-left border border-black/10 rounded-lg">
      <thead className="border-b border-black/10 bg-white ">
        <tr>
          {TABLE_HEAD.map((head) => (
            <th key={head} className="p-4 pt-10">
              <Typography
                variant="small"
                color="blue-gray"
                className="font-bold leading-none"
              >
                {head}
              </Typography>
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="roudned-md">
        {transactions.map((transaction, index) => {
          return (
            <tr
              key={transaction.id}
              className={`${
                index % 2
                  ? "bg-white border-t border-b border-black/10"
                  : "bg-transparent"
              }`}
            >
              <td className="p-4">
                <Typography
                  variant="small"
                  color="blue-gray"
                  className="font-bold"
                >
                  {truncateString(transaction.txHash, 20)}
                </Typography>
              </td>
              <td className="p-4">
                <Typography
                  variant="small"
                  className="font-normal text-gray-600"
                >
                  {transaction.chainId}
                </Typography>
              </td>
              <td className="p-4">
                <ScoreProgressBar score={transaction.details.score} />
              </td>
              <td className="p-4">
                <Typography
                  variant="small"
                  className="font-normal text-gray-600"
                >
                  {transaction.severity}
                </Typography>
              </td>
              <td className="p-4">
                <Typography
                  variant="small"
                  className="font-normal text-gray-600"
                >
                  {transaction.details.isFlashLoan ? (
                    <span className="bg-blue-100 border border-blue-400 text-blue-800 text-sm px-2 rounded-full">
                      Flash Loan
                    </span>
                  ) : (
                    <span className="bg-gray-100 border border-gray-400 text-gray-800 text-sm px-2 rounded-full">
                      Other
                    </span>
                  )}
                </Typography>
              </td>

              <td className="p-4">
                <Typography
                  variant="small"
                  className="font-normal text-gray-600"
                >
                  {transaction.isAttack ? (
                    <span className="bg-red-100 border border-red-400 text-red-800 text-sm px-2 rounded-full">
                      Attack Detected
                    </span>
                  ) : (
                    <span className="bg-green-100 border border-green-400 text-green-800 text-sm px-2 rounded-full">
                      Potentially Safe
                    </span>
                  )}
                </Typography>
              </td>
              <td className="p-4">
                <Button
                  color="black"
                  size="sm"
                  variant="outlined"
                  onClick={() => router.push(`/transactions/${transaction.id}`)}
                >
                  More details
                </Button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};
