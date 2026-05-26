export interface LoginPayload {
  email: string
  password: string
}

export interface AuthTokens {
  access_token: string
  token_type: string
}

export interface AdminUser {
  id: string
  email: string
  full_name: string | null
  is_active: boolean
}
