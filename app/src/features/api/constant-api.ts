import { fetchBaseQuery } from "@reduxjs/toolkit/query";

export const API_HOST = process.env.NEXT_PUBLIC_API_URL;

export const getFetchBaseQuery = (path: string) =>
  fetchBaseQuery({
    baseUrl: `${API_HOST}${path}`,
  });
