"use client"

import { useEffect } from "react"
import { oauthValidator } from "@/utils/oauth-validator"
import LoadingScreen from "@/components/LoadingScreen"

const GoogleOAuthCallback = () => {
  useEffect(() => {
    oauthValidator("auth/google/callback", "google")
  }, [])

  return <LoadingScreen />
}

export default GoogleOAuthCallback
