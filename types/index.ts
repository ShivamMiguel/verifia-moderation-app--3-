export interface Content {
  id: string
  type: "image" | "text"
  status: "approved" | "rejected" | "review"
  score: number
  data: string
  createdAt: string
  updatedAt: string
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface ApiResponse<T> {
  data: T
  message?: string
  error?: string
}
