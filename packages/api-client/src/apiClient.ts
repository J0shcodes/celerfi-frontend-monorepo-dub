import { API_BASE_URL } from "./config"
import { ApiError } from "./errors"
import type { ApiClient, RequestConfig } from "./types"

export async function apiRequest<T>(
  endpoint: string,
  options?: RequestConfig,
  body?: any
): Promise<T> {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(options?.headers || {}),
  }

  let url = `${API_BASE_URL}${endpoint}`

  if (options?.params) {
    const searchParams = new URLSearchParams(options.params)
    url += `?${searchParams.toString()}`
  }

  const res = await fetch(url, {
    ...options,
    method: options?.method ?? (body ? "POST" : "GET"),
    headers,
    body: body ? JSON.stringify(body) : undefined,
    credentials: "include",
    cache: "no-store",
  })

  if (!res.ok) {
    const text = await res.text()
    let data: any
    try {
      data = JSON.parse(text)
    } catch {
      data = text
    }
    throw new ApiError(res.status, data?.message || res.statusText, data)
  }

  return res.json() as Promise<T>
}

export const apiClient: ApiClient = {
  get: <T>(
    endpoint: string,
    // proxy?: boolean | undefined,
    options?: RequestConfig | undefined
  ) => apiRequest<T>(endpoint, { ...options, method: "GET" }),

  post: <T>(
    endpoint: string,
    // proxy?: boolean | undefined,
    options?: RequestConfig | undefined,
    body?: any
  ) => apiRequest<T>(endpoint, { ...options, method: "POST" }, body),

  put: <T>(
    endpoint: string,
    // proxy?: boolean | undefined,
    options?: RequestConfig | undefined,
    body?: any
  ) => apiRequest<T>(endpoint, { ...options, method: "PUT" }, body),

  delete: <T>(
    endpoint: string,
    // proxy?: boolean | undefined,
    options?: RequestConfig | undefined
  ) => apiRequest<T>(endpoint, { ...options, method: "DELETE" }),
}
