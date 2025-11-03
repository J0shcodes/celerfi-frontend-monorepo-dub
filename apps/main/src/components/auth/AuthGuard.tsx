"use client"

import { useRouter, usePathname } from "next/navigation"
import { useEffect } from "react"
import { useAuth } from "@celerfi/hooks"
import LoadingScreen from "../LoadingScreen"

const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter()
  const pathname = usePathname()
  const { data, isLoading } = useAuth()

  useEffect(() => {
    if (isLoading) return
    if (!data?.organization) return

    const onboardingComplete = data.organization.onboardingCompletedAt

    if (!onboardingComplete && pathname !== "/onboarding") {
      router.push("/onboarding")
    } else if (onboardingComplete && pathname === "/onboarding") {
      window.location.replace("http://localhost:3001")
    }
  }, [data, isLoading, pathname, router])

  if (isLoading) return <LoadingScreen />

  return <div className="h-full w-full bg-red-500">{children}</div>
}

export default AuthGuard
