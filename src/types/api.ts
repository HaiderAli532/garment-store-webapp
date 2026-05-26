export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  page_size: number
  pages: number
}

export interface ApiErrorBody {
  detail?: string | { msg: string; loc?: string[] }[]
  message?: string
}
