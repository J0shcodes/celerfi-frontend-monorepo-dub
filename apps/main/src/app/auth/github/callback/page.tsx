"use client"

import { useEffect } from "react"
import { oauthValidator } from "@/utils/oauth-validator"
import LoadingScreen from "@/components/LoadingScreen"

const GithubOAuthCallback = () => {
  useEffect(() => {
    oauthValidator("auth/github/callback", "github")
  }, [])

  return <LoadingScreen />
}

export default GithubOAuthCallback
