import { createApi, type BaseQueryFn } from '@reduxjs/toolkit/query/react';
import { axiosClient } from '@/services/axiosClient';
import type { AxiosRequestConfig } from 'axios';

const axiosBaseQuery =
  (): BaseQueryFn<{ url: string; method?: AxiosRequestConfig['method']; data?: unknown }> =>
  async ({ url, method = 'GET', data }) => {
    try {
      const result = await axiosClient({ url, method, data });
      return { data: result.data };
    } catch (error) {
      return { error: { status: 500, data: (error as Error).message } };
    }
  };

export const financeApi = createApi({
  reducerPath: 'financeApi',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['Transactions', 'Cards', 'Budgets'],
  endpoints: (builder) => ({
    getUkMarketRates: builder.query<{ gbpUsd: number; gbpEur: number; boeBaseRate: number }, void>({
      query: () => ({ url: '/finance/uk-rates', method: 'GET' }),
    }),
  }),
});

export const { useGetUkMarketRatesQuery } = financeApi;
