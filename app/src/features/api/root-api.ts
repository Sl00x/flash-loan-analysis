import { Block } from "@/interfaces/Block";
import { Transaction } from "@/interfaces/Transaction";
import { createApi } from "@reduxjs/toolkit/query/react";
import { getFetchBaseQuery } from "./constant-api";

export const rootApi = createApi({
  reducerPath: "rootApi",
  baseQuery: getFetchBaseQuery(""),
  tagTypes: ["BLOCK", "TRANSACTION"],
  keepUnusedDataFor: 60,
  endpoints: (builder) => ({
    getLastBlock: builder.query<Block[], void>({
      query: () => ({
        url: "/block/last",
      }),
      providesTags: ["BLOCK"],
    }),

    getAllBlock: builder.query<Block[], void>({
      query: () => ({
        url: `/block`,
      }),
      providesTags: ["BLOCK"],
    }),

    startScan: builder.mutation<Block, { blockNumber: number }>({
      query: (body) => ({
        url: "/block",
        method: "POST",
        body,
      }),
      invalidatesTags: ["BLOCK", "TRANSACTION"],
    }),

    getTransaction: builder.query<Transaction, string>({
      query: (id: string) => ({
        url: `/transaction/${id}`,
      }),
      providesTags: ["TRANSACTION"],
    }),

    getAllTransactionFromBlock: builder.query<Transaction[], string>({
      query: (id: string) => ({
        url: `/block/${id}/transactions`,
      }),
      providesTags: ["TRANSACTION"],
    }),
  }),
});

export const {
  useStartScanMutation,
  useGetAllBlockQuery,
  useGetAllTransactionFromBlockQuery,
  useGetLastBlockQuery,
  useGetTransactionQuery,
} = rootApi;
