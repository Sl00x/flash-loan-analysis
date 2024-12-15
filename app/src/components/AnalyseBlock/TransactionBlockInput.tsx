"use client";
import { Button } from "@material-tailwind/react";
import { RiLoader2Line, RiSendPlaneLine } from "@remixicon/react";
import React from "react";

interface Props {
  value: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onClick?: () => void;
  loading?: boolean;
}

const TransactionBlockInput = (props: Props) => {
  return (
    <div className="relative flex w-full items-center">
      <input
        type="text"
        value={props.value}
        onChange={props.onChange}
        className="border border-black/10 rounded-md text-black bg-black/5 h-full w-full outline-none px-2 py-2 z-9 "
        placeholder="Select Transaction Hash / Block Number to scan..."
      />
      <Button
        size="sm"
        className="cursor-pointer !absolute right-1 rounded z-10"
        variant="filled"
        disabled={props.loading}
        onClick={props.onClick}
      >
        {props.loading ? (
          <RiLoader2Line className="animate-spin" size={16} />
        ) : (
          <RiSendPlaneLine size={16} />
        )}
      </Button>
    </div>
  );
};
export default TransactionBlockInput;
