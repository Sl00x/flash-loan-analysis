"use client";

import { AllBlockTable } from "@/components/Transaction/AllBlockTable";
import { Button } from "@material-tailwind/react";
import { useRouter } from "next/navigation";

const AllBlockListedPage = () => {
  const router = useRouter();
  return (
    <div className="space-y-4 w-full h-full">
      <Button
        color="black"
        size="sm"
        variant="outlined"
        onClick={() => router.push(`/`)}
      >
        Go back
      </Button>
      <AllBlockTable />
    </div>
  );
};
export default AllBlockListedPage;
