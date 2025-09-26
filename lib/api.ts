const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api"

interface ApiResponse<T> {
  data: T
  error?: string
}

class ApiService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`

    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    }

    try {
      const response = await fetch(url, config)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Erro na requisição")
      }

      return data
    } catch (error) {
      console.error("API Error:", error)
      throw error
    }
  }

  // Auth
  async login(email: string, password: string) {
    return this.request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    })
  }

  // Contents
  async getContents() {
    return this.request("/contents")
  }

  async updateContentStatus(id: string, status: "approved" | "rejected" | "review") {
    return this.request(`/contents/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    })
  }

  async uploadContent(formData: FormData) {
    return this.request("/contents", {
      method: "POST",
      body: formData,
      headers: {}, // Remove Content-Type for FormData
    })
  }
}

export const api = new ApiService()
