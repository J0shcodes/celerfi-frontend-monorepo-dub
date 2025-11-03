import { afterEach } from "vitest"
import { cleanup, render, RenderOptions } from "@testing-library/react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import React, { ReactElement } from "react"

// Automatically clean up after each test
afterEach(() => {
  cleanup()
})

// Extend render with QueryClientProvider wrapper
const createTestQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  })
}

export function customRender(
  ui: ReactElement,
  options?: Omit<RenderOptions, "queries">
) {
  const testClient = createTestQueryClient()
  return render(
    <QueryClientProvider client={testClient}>{ui}</QueryClientProvider>,
    options
  )
}

// Re-export everything
export * from "@testing-library/react"
export { customRender as render }
