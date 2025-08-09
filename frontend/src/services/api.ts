import axios from 'axios'
import { ApiResponse } from '@/types'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    // Return the response for successful responses
    return response
  },
  (error) => {
    // Handle different error types
    if (error.response) {
      // Server responded with error status
      const message = error.response.data?.error?.message || error.response.statusText
      throw new Error(message)
    } else if (error.request) {
      // Request was made but no response
      throw new Error('Network error - please check your connection')
    } else {
      // Something else happened
      throw new Error(error.message || 'An unexpected error occurred')
    }
  }
)

// API methods
export const api = {
  get: <T>(url: string): Promise<ApiResponse<T>> => apiClient.get(url).then(res => res.data),
  post: <T>(url: string, data?: any): Promise<ApiResponse<T>> => apiClient.post(url, data).then(res => res.data),
  put: <T>(url: string, data?: any): Promise<ApiResponse<T>> => apiClient.put(url, data).then(res => res.data),
  delete: <T>(url: string): Promise<ApiResponse<T>> => apiClient.delete(url).then(res => res.data),
  patch: <T>(url: string, data?: any): Promise<ApiResponse<T>> => apiClient.patch(url, data).then(res => res.data),
}

export default api 