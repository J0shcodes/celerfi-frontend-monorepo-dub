import { getNextRedirectUrl } from "./get-next-redirect-url"
import { apiClient } from "@celerfi/api-client"
import { toast } from "sonner"
import { handleApiError } from "@celerfi/utils"
import { AuthResponse } from "@/interfaces/auth"

export const oauthValidator = async (
  callbackUrl: string,
  oauthType: string
) => {
  const urlParams = new URLSearchParams(window.location.search)
  const code = urlParams.get("code")
  const state = urlParams.get("state")
  const error = urlParams.get("error")
  const next = getNextRedirectUrl()

  if (error) {
    window.location.replace("/auth/signup")
    return
  }

  try {
    const response: AuthResponse = await apiClient.get(
      `${callbackUrl}?code=${code}&state=${state}`
    )

    const onboardingAt = response.data.user.organization.onboardingCompletedAt

    if (!onboardingAt) {
      window.location.replace("/auth/onboarding")
    } else {
      if (next) {
        window.location.replace(next)
      } else {
        toast.message("Access Granted. Connecting to Command Center")
        window.location.replace("http://localhost:3001")
      }
    }
  } catch (error) {
    handleApiError(error)
    toast.error(`Failed to complete ${oauthType} authentication`)
    window.location.replace("/auth/signup")
  }
}
