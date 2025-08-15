export interface IResponse<TData = unknown> {
	data?: TData;
	success?: boolean;
	message?: string;
	statusCode?: number;
	totalCount?: number;
	token?: string;
	[key: string]: unknown;
}

export interface IQueryParams {
	q?: string;
	page?: number;
	pageSize?: number;
	sortBy?: string;
	sortDirection?: "asc" | "desc" | "ASC" | "DESC";
	[key: string]: unknown;
}
