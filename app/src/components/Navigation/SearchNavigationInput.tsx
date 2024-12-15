"use client";
import { Button } from "@material-tailwind/react";
import { RiSearch2Line } from "@remixicon/react";
import React from "react";

interface Props {
  value: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const SearchInput = (props: Props) => {
  return (
    <div className="relative flex w-[550px] items-center">
      <input
        type="text"
        value={props.value}
        onChange={props.onChange}
        className="border border-white/50 rounded-md text-black h-full w-full outline-none px-2 py-2 z-9 "
        placeholder="Search By Transaction Hash / Block Number"
      />
      <Button
        size="sm"
        className="cursor-pointer !absolute right-1 rounded z-10"
        variant="filled"
      >
        <RiSearch2Line size={16} />
      </Button>
    </div>
  );
};
export default SearchInput;
