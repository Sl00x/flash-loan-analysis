"use client";

import { BlockTransactionsTable } from "@/components/Transaction/BlockTransactionsTable";
import { Button } from "@material-tailwind/react";
import { useParams, useRouter } from "next/navigation";

const TransactionFromBlockPage = () => {
  const { id } = useParams();
  const router = useRouter();
  if (!id) return;
  return (
    <div className="space-y-4 w-full h-full">
      <Button
        color="black"
        size="sm"
        variant="outlined"
        onClick={() => router.back()}
      >
        Go back
      </Button>
      <BlockTransactionsTable id={id as string} />
    </div>
  );
};
export default TransactionFromBlockPage;
