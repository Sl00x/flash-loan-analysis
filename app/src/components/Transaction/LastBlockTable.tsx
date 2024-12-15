"use client";
import { useGetLastBlockQuery } from "@/features/api/root-api";
import { Button, Typography } from "@material-tailwind/react";
import { useRouter } from "next/navigation";

const TABLE_HEAD = ["ID", "Block", "Transactions", "More"];

export const LastBlockTable = () => {
  const { data: blocks } = useGetLastBlockQuery();
  const router = useRouter();
  if (!blocks) return;
  return (
    <table className="w-full min-w-max table-auto text-left ">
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
        {blocks.map((block, index) => {
          return (
            <tr
              key={block.id}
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
                  {block.id}
                </Typography>
              </td>
              <td className="p-4">
                <Typography
                  variant="small"
                  className="font-normal text-gray-600"
                >
                  {block.number}
                </Typography>
              </td>
              <td className="p-4">
                <Typography
                  variant="small"
                  className="font-normal text-gray-600"
                >
                  {block.transaction_count}
                </Typography>
              </td>

              <td className="p-4">
                <Button
                  color="black"
                  size="sm"
                  variant="outlined"
                  onClick={() => router.push(`/blocks/${block.id}`)}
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
