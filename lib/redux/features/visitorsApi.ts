
import { baseApi } from '@/lib/redux/baseApi';

export interface Visitor {
    _id: string;
    visitorId: string;
    page: string;
    browser: string;
    device: string;
    os: string;
    referrer: string;
    visitCount: number;
    lastVisitedAt: string;
    createdAt: string;
}

export interface VisitorStats {
    totalVisitors: number;
    totalPageViews: number;
    deviceStats: {
        _id: string;
        count: number;
    }[];
    browserStats: {
        _id: string;
        count: number;
    }[];
    recentVisitors: Visitor[];
}

export interface VisitorResponse {
    success: boolean;
    data: Visitor[];
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

export interface VisitorQueryParams {
    page?: number;
    limit?: number;
    search?: string;
    device?: string;
}

export interface VisitorsApiResponse {
    success: boolean;
    data: Visitor[];
    pagination: VisitorPagination;
}

export interface VisitorLocation {
    city: string;
    country: string;
    state: string;
}

export interface Visitor {
    _id: string;
    page: string;
    visitorId: string;
    __v: number;
    browser: string;
    createdAt: string;
    device: string;
    ipAddress: string;
    lastVisitedAt: string;
    location: VisitorLocation;
    os: string;
    referrer: string;
    updatedAt: string;
    userAgent: string;
    visitCount: number;
}

export interface VisitorPagination {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export const visitorsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Get all visitors
        getVisitors: builder.query<VisitorsApiResponse, {
            page?: number;
            limit?: number;
        }>({
            query: (params) => ({
                url: '/visitors',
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

        // Get visitor statistics
        getVisitorStats: builder.query<
            { success: boolean; data: VisitorStats },
            void
        >({
            query: () => '/visitors/stats',
            providesTags: [{ type: 'Visitors', id: 'STATS' }],
        }),

        // Get visitor details
        getVisitorById: builder.query<
            { success: boolean; data: Visitor },
            string
        >({
            query: (id) => `/visitors/${id}`,
            providesTags: (result, error, id) => [
                { type: 'Visitors', id },
            ],
        }),

        // Delete visitor
        deleteVisitor: builder.mutation<
            { success: boolean; message: string },
            string
        >({
            query: (id) => ({
                url: `/visitors/${id}`,
                method: 'DELETE',
            }),

            invalidatesTags: [
                { type: 'Visitors', id: 'LIST' },
                { type: 'Visitors', id: 'STATS' },
            ],
        }),

    }),

    overrideExisting: false,
});

export const {
    useGetVisitorsQuery,
    useGetVisitorStatsQuery,
    useGetVisitorByIdQuery,
    useDeleteVisitorMutation,
} = visitorsApi;
