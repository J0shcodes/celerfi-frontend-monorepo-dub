import { vi, describe, it, expect, beforeEach } from "vitest"
import { apiClient } from "./apiClient"
import { ApiError } from "./errors"

const mockFetch = vi.fn()
global.fetch = mockFetch as any

describe("apiClient", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("makes a successful GET request", async () => {
    const mockResponse = { message: "ok" }
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
      status: 200,
      statusText: "OK",
    })

    const data = await apiClient.get("/test")

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining("test"),
      expect.objectContaining({
        method: "GET",
        credentials: "include",
        cache: "no-store",
        headers: expect.objectContaining({
          "Content-Type": "application/json",
        }),
      })
    )

    expect(data).toEqual(mockResponse)
  })

  it("appends query parameters correctly", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ success: true }),
      status: 200,
      statusText: "OK",
    })

    await apiClient.get("users", { params: { page: "2", limit: "10" } })
    const calledUrl = mockFetch.mock.calls[0][0]

    expect(calledUrl).toContain("?page=2&limit=10")
  })

  it("sends JSON body for POST requests", async () => {
    const mockResponse = { id: 1 }
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
      status: 201,
      statusText: "Created",
    })

    const body = { name: "John" }
    const data = await apiClient.post("users", undefined, body)

    const [, options] = mockFetch.mock.calls[0]
    expect(options.method).toBe("POST")
    expect(options.body).toBe(JSON.stringify(body))
    expect(data).toEqual(mockResponse)
  })

  it("handles PUT requests correctly", async () => {
    const mockResponse = { updated: true }
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
      status: 200,
      statusText: "OK",
    })

    const data = await apiClient.put("users/1", undefined, { name: "Doe" })
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining("users/1"),
      expect.objectContaining({
        method: "PUT",
      })
    )
    expect(data).toEqual(mockResponse)
  })

  it("handles DELETE requests correctly", async () => {
    const mockResponse = { deleted: true }
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
      status: 200,
      statusText: "OK",
    })

    const data = await apiClient.delete("users/1")
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining("users/1"),
      expect.objectContaining({
        method: "DELETE",
      })
    )
    expect(data).toEqual(mockResponse)
  })

  it("throws ApiError on failed JSON response", async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 400,
      statusText: "Bad Request",
      text: () =>
        Promise.resolve(JSON.stringify({ message: "Invalid request" })),
    })

    await expect(apiClient.get("bad")).rejects.toBeInstanceOf(ApiError)
    await expect(apiClient.get("bad")).rejects.toMatchObject({
      status: 400,
      message: "Invalid request",
    })
  })

  it("throws ApiError on failed non-JSON response", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      statusText: "Internal Server Error",
      text: () => Promise.resolve("Internal Server Error"),
    })

    await expect(apiClient.get("error")).rejects.toThrow(
      "Internal Server Error"
    )
  })

  it("includes credentials and disables cache by default", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({}),
      status: 200,
      statusText: "OK",
    })

    await apiClient.get("test")

    expect(mockFetch).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        credentials: "include",
        cache: "no-store",
      })
    )
  })
})
