"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { apiClient } from "@celerfi/api-client"
import LoadingScreen from "@/components/LoadingScreen"

const AuthCallback = () => {
  const router = useRouter()
  useEffect(() => {
    const handleCallback = async () => {
      const urlParams = new URLSearchParams(window.location.search)
      const error = urlParams.get("error")

      // console.log(sessionToken, user)

      if (error) router.push("/auth/signup")

      // if (!sessionToken) router.push("/auth/signup")

      // const body = {}
      // try {
      //   const response = await clientApiClient.post(
      //     "auth/set-cookie",
      //     true,
      //     {},
      //     { token: sessionToken }
      //   )
      // } catch (error) {
      //   toast.error("Failed to authenticate user")
      //   // router.push("/auth/signup")
      // }

      //

      try {
        await apiClient.get("auth/logout", {})
        // console.log(response)
      } catch (error) {
        // handleApiError(error)
        console.error(error)
      }

      // router.push("/auth/onboarding")
    }

    handleCallback()
  }, [router])

  return <LoadingScreen />
}

export default AuthCallback
