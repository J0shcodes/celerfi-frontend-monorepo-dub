import { useQuery } from "@tanstack/react-query"
import { apiClient } from "@celerfi/api-client"
import { handleApiError } from "@celerfi/utils"
import { TeamMember, TeamMembersResponse } from "@/interfaces/team"

export function useTeam(searchParams: string) {
  const {
    data: team,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["team"],
    queryFn: async (): Promise<TeamMember[] | undefined> => {
      try {
        const response: TeamMembersResponse = await apiClient.get(
          `team?search${searchParams}`
        )
        return response.data
      } catch (error) {
        handleApiError(error)
        return undefined
      }
    },
  })
  return { team, isLoading, error }
}
