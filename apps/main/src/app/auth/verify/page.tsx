"use client"

import { Button } from "@celerfi/ui"
import { toast } from "sonner"

import AuthContainer from "@/components/auth/AuthContainer"
import Link from "next/link"
import { useUserStore } from "@/store/useUserStore"
import { maskEmail } from "@celerfi/utils"
import { apiClient } from "@celerfi/api-client"

const Verify = () => {
  const { email, setLoading, loading } = useUserStore()

  const resendMagicLink = async () => {
    setLoading(true)

    const body = {
      email,
    }

    try {
      await apiClient.post("auth/magic-link", undefined, body)

      toast.success("Magic link sent!")
    } catch (error) {
      console.error(error)
      toast("Failed to send magic link. Please try again")
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthContainer
      title="Verify your email"
      titleWidth="18.75rem"
      showVisualAsset
    >
      <div className="mt-6 flex flex-col gap-y-6">
        <div className="text-center">
          <p>We&apos;ve sent a verification link to {maskEmail(email)}</p>
          <p>Please check your inbox to continue.</p>
        </div>
        <div className="flex flex-col gap-y-4">
          <Button fullWidth onClick={resendMagicLink}>
            {loading ? "Resending..." : "Resend Email"}
          </Button>
          <div className="text-center text-sm">
            Wrong email?{" "}
            <span>
              <Link href="/auth/signup">Go back</Link>
            </span>
          </div>
        </div>
      </div>
    </AuthContainer>
  )
}

export default Verify
