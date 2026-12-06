
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { baseApi } from '../baseApi';

const baseQuery = fetchBaseQuery({
    baseUrl: process.env.API_URL,
    credentials: 'include',

    prepareHeaders: async (headers) => {

        return headers;
    },
});

export const productsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Get all visitors
        getProducts: builder.query<any, {
            page?: number;
            limit?: number;
        }>({
            query: (params) => ({
                url: '/products',
                params,
            }),

            // providesTags: (result) =>
            //     result
            //         ? [
            //             ...result.data.map(({ _id }) => ({
            //                 type: 'Visitors' as const,
            //                 id: _id,
            //             })),
            //             { type: 'Visitors', id: 'LIST' },
            //         ]
            //         : [{ type: 'Visitors', id: 'LIST' }],
        }),
    }),
});

export const {
    useGetProductsQuery,
    useLazyGetProductsQuery
} = productsApi;