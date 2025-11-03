import { useQuery } from "@tanstack/react-query"
import { apiClient } from "@celerfi/api-client"
import { PricingResponse } from "./types/pricing"
import { handleApiError } from "@celerfi/utils"

export function usePricing() {
  const {
    data: pricingPlans,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["pricing-plans"],
    queryFn: async (): Promise<PricingResponse | undefined> => {
      try {
        const response: PricingResponse = await apiClient.get(
          "pricing-plans",
          {}
        )
        return response
      } catch (error) {
        handleApiError(error)
      }
    },
  })

  return { pricingPlans, isLoading, error }
}
