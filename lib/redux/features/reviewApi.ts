
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({
    baseUrl: process.env.API_URL,
    credentials: 'include',

    prepareHeaders: async (headers) => {

        return headers;
    },
});

export const baseApi = createApi({
    reducerPath: 'api',

    baseQuery,

    tagTypes: [
        'Visitors',
    ],

    endpoints: () => ({}),
});
