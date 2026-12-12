
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { baseApi } from '../baseApi';

const baseQuery = fetchBaseQuery({
    baseUrl: process.env.API_URL,
    credentials: 'include',

    prepareHeaders: async (headers) => {

        return headers;
    },
});

export const settingApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Get General Settings
        getGeneralSetting: builder.query<any, void>({
            query: () => ({
                url: '/setting/general',
                method: 'GET',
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
    useGetGeneralSettingQuery,
} = settingApi;