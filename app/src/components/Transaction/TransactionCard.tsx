"use client";
import { Transaction } from "@/interfaces/Transaction";
import { truncateString } from "@/utils/text-format";
import { Button, Card, CardBody, Typography } from "@material-tailwind/react";

interface Props {
  transaction: Transaction;
}

export const TransactionCard = (props: Props) => {
  return (
    <Card className="overflow-hidden border border-gray-300 shadow-sm">
      <CardBody>
        <Typography className="mb-1 text-xs font-semibold">
          Block Number: {props.transaction.blockNumber}
        </Typography>
        <div className="flex items-start justify-between space-y-2">
          <div className="flex items-center gap-3 space-y-2">
            <div>
              <Typography className="text-black font-semibold" variant="small">
                {truncateString(
                  props.transaction.from,
                  props.transaction.from.length / 2
                )}
              </Typography>
              <Typography variant="small" className="text-xs">
                {new Date(props.transaction.created_at).toDateString()}
              </Typography>
            </div>
          </div>
          <Button size="sm" variant="outlined" className="border-gray-300">
            see details
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};
