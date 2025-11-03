import { toast } from "sonner"
import { ApiError } from "@celerfi/api-client"

export const handleApiError = (error: unknown) => {
  if (error instanceof ApiError) {
    switch (error.status) {
      case 400:
        toast.error("Bad request - Please try again")
        console.error("Bad request - Please try again")
        break

      case 401:
        {
          toast.error("Session expired - Please sign in again.")
          console.warn("401 Unauthorized - redirecting to signup/login")

          const currentPathname = window.location.pathname

          if (currentPathname !== "/auth/signup") {
            const currentUrl = window.location.pathname + window.location.search
            const encodeNext = encodeURIComponent(currentUrl)

            window.location.replace(
              `http://localhost:3000/auth/signup?next=${encodeNext}`
            )
          }
        }

        break

      case 403:
        toast.error("Forbidden - You don't have access to this resource.")
        console.error("Forbidden - You don't have access to this resource.")
        break

      case 404:
        toast.error("Not Found - The requested resource doesn't exits.")
        console.error(
          "Not Found - The requested resource doesn't exits. Ensure you are using the correct api url"
        )
        break

      case 500:
        toast.error("Server Error - Please try again later")
        console.error("Server Error - Please try again later")
        break

      default:
        toast.error(`Error ${error.status}: ${error.message}`)
        console.error(`Error ${error.status}: ${error.message}`)
    }
  } else {
    toast.error("Network error - Please check your connection")
    console.error("Network error:", error)
  }
}
