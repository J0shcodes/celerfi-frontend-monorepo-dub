// export const API_BASE_URL =
//   process.env.NEXT_PUBLIC_API_BASE_URL!

export interface RequestConfig extends RequestInit {
  params?: Record<string, string>
}

export interface ApiClient {
  get<T>(endpoint: string, options?: RequestConfig): Promise<T>
  post<T>(
    endpoint: string,
    // proxy?: boolean,
    options?: RequestConfig,
    body?: any
  ): Promise<T>
  put<T>(
    endpoint: string,
    // proxy?: boolean,
    options?: RequestConfig,
    body?: any
  ): Promise<T>
  delete<T>(
    endpoint: string,
    // proxy?: boolean,
    options?: RequestConfig
  ): Promise<T>
}

// export interface ApiClient {
//   get<T>(endpoint: string, options?: RequestConfig): Promise<T>
//   post<T>(
//     endpoint: string,
//     options?: RequestConfig,
//     body?: any
//   ): Promise<T>
//   put<T>(
//     endpoint: string,
//     options?: RequestConfig,
//     body?: any
//   ): Promise<T>
//   delete<T>(
//     endpoint: string,
//     options?: RequestConfig
//   ): Promise<T>
// }
