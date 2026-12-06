
import { baseApi } from '@/lib/redux/baseApi';
 
interface ContactFormData {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
}

export interface ContactQueriesResponse {
    success: boolean;
    message: string;
    data: IContactQuery[];
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
    summary: {
        total: number;
        new: number;
    };
}

export type ContactStatus = "new" | "in-progress" | "resolved" | "closed";

export interface IContactQuery {
    _id: string;
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    status: ContactStatus;
    createdAt: string;
    updatedAt: string;
    __v: number;
}

export interface ContactResponse {
    success: boolean;
    message: string;
    data: IContactQuery;
}

export const contactApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Delete visitor
        createContactInfo: builder.mutation<
            ContactResponse,
            ContactFormData
        >({
            query: (body) => ({
                url: `/contact`,
                method: 'POST',
                body: body,
            }),

            // invalidatesTags: [
            //     { type: 'Visitors', id: 'LIST' },
            //     { type: 'Visitors', id: 'STATS' },
            // ],
        }),

        getContactInfo: builder.query<
            ContactQueriesResponse, void
        >({
            query: (body) => ({
                url: `/contact/contact`,
            }),

            // invalidatesTags: [
            //     { type: 'Visitors', id: 'LIST' },
            //     { type: 'Visitors', id: 'STATS' },
            // ],
        }),

    }),

    overrideExisting: false,
});

export const {
    useCreateContactInfoMutation,
    useGetContactInfoQuery
} = contactApi;
