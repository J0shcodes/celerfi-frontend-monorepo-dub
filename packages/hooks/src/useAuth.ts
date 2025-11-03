import { useQuery } from "@tanstack/react-query"
import { apiClient } from "@celerfi/api-client"
import { UserResponse } from "./types/user"
import { handleApiError } from "@celerfi/utils"

export const useAuth = () => {
  return useQuery({
    queryKey: ["auth", "me"],
    queryFn: async () => {
      try {
        const response: UserResponse = await apiClient.get("auth/me")
        return response.data
      } catch (error) {
        handleApiError(error)
        return null
      }
    },
    retry: false,
  })
}
