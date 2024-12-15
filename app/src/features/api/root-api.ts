import { Transaction, TransactionAnalysed } from "@/interfaces/Transaction";
import { createApi } from "@reduxjs/toolkit/query/react";
import { getFetchBaseQuery } from "./constant-api";

export const rootApi = createApi({
  reducerPath: "rootApi",
  baseQuery: getFetchBaseQuery(""),
  tagTypes: ["TRANSACTION"],
  keepUnusedDataFor: 60,
  endpoints: (builder) => ({
    getLastFive: builder.query<Transaction[], void>({
      query: () => ({
        url: "/transaction/last",
      }),
      providesTags: ["TRANSACTION"],
    }),

    getTransactionAnalysed: builder.query<TransactionAnalysed, string>({
      query: (id: string) => ({
        url: `/transaction/analysed/${id}`,
      }),
      providesTags: ["TRANSACTION"],
    }),
    getAllTransaction: builder.query<TransactionAnalysed[], void>({
      query: () => ({
        url: `/transaction`,
      }),
      providesTags: ["TRANSACTION"],
    }),
    getLastAnalysedFive: builder.query<TransactionAnalysed[], void>({
      query: () => ({
        url: "/transaction/last/analysed",
      }),
      providesTags: ["TRANSACTION"],
    }),
    startAnalyse: builder.mutation<
      void,
      { blockNumber?: number; transactionHash?: string }
    >({
      query: (body) => ({
        url: "/block",
        method: "POST",
        body,
      }),
      invalidatesTags: ["TRANSACTION"],
    }),
  }),
});

export const {
  useGetLastFiveQuery,
  useGetTransactionAnalysedQuery,
  useStartAnalyseMutation,
  useGetLastAnalysedFiveQuery,
  useGetAllTransactionQuery,
} = rootApi;
