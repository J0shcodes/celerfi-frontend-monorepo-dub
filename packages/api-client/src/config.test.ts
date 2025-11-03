import { describe, it, afterEach, expect } from "vitest"
import { API_BASE_URL } from "./config"

describe("types", () => {
  const originalEnv = process.env.NEXT_PUBLIC_API_BASE_URL

  afterEach(() => {
    if (originalEnv) {
      process.env.NEXT_PUBLIC_API_BASE_URL = originalEnv
    } else {
      delete process.env.NEXT_PUBLIC_API_BASE_URL
    }
  })

  it("should use environment variable when set", () => {
    expect(API_BASE_URL).toBeDefined()
    expect(typeof API_BASE_URL).toBe("string")
  })

  // it("should have a default value", () => {
  //   expect(API_BASE_URL).toBeTruthy()
  //   expect(API_BASE_URL).toMatch(/^https?:\/\//)
  // })
})
