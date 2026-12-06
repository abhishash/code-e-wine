export interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data: T;
}

export interface ApiError {
    success: false;
    message: string;
    statusCode?: number;
}


export type ApiParams = Record<
    string,
    string | number | boolean | null | undefined
>;

export interface ApiFetcherOptions extends Omit<RequestInit, "body"> {
    params?: ApiParams;
    body?: BodyInit | null;
}
