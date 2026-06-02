export interface User {
  id: string
  email: string
  full_name?: string
}

export interface AuthResponse {
  access_token: string
  token_type: string
}

export interface Item {
  id: string
  name: string
  description?: string
  category: string
  created_at: string
  updated_at?: string
}

export interface PaginatedItems {
  items: Item[]
  total: number
  page: number
  pages: number
}

export interface FileRecord {
  id: string
  filename: string
  size: number
  mime_type: string
  created_at: string
  url?: string
}

export interface UploadResponse {
  id: string
  filename: string
  object_key: string
  url: string
}
