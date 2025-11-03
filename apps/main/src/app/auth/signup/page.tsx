"use client"

import { type ChangeEvent, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@celerfi/ui"
import Image from "next/image"
import { apiClient } from "@celerfi/api-client"
import { useAuth } from "@celerfi/hooks"

import { useUserStore } from "@/store/useUserStore"
import AuthContainer from "@/components/auth/AuthContainer"
import { toast } from "sonner"
import { emailSchema } from "@/schemas/auth-schemas"
import { handleApiError } from "@celerfi/utils"

// interface MagicLinkRequestResponse {
//   data: null
//   message: string
//   status: string
// }

const SignupPage = () => {
  const [email, setEmailInput] = useState<string | undefined>(undefined)
  const [error, setError] = useState<string>("")
  const [isValid, setIsValid] = useState<boolean>(false)
  const router = useRouter()
  const { data, isLoading } = useAuth()

  useEffect(() => {
    if (isLoading) return
    if (!data?.organization) return

    const onboardingComplete = data.organization.onboardingCompletedAt

    if (!onboardingComplete) {
      router.push("/onboarding")
    } else if (onboardingComplete) {
      toast.message("Signed in. Connecting to Command Center")
      window.location.replace("http://localhost:3001")
    }
  }, [data, isLoading, router])

  const { setEmail, loading, setLoading } = useUserStore()

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setEmailInput(value)

    const result = emailSchema.safeParse({ email: value })

    if (!result.success) {
      setError(result.error.issues[0].message)
      setIsValid(false)
    } else {
      setEmail("")
      setIsValid(true)
      setError("")
    }
  }

  const handleMagicLinkRequest = async (e: React.FormEvent) => {
    e.preventDefault()

    const result = emailSchema.safeParse({ email })
    if (!result.success) {
      setError(result.error.issues[0].message)
      setIsValid(false)
      return
    }

    setLoading(true)

    const body = {
      email,
    }

    try {
      await apiClient.post("auth/magic-link", undefined, body)
      setEmail(email)
      toast.success("Magic link sent!")
      router.push("/auth/verify")
    } catch (error) {
      handleApiError(error)
      toast.error("Failed to send magic link. Please try again")
      setEmailInput("")
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignIn = () => {
    window.location.href =
      "https://celerfi-developer-backend.onrender.com/v1/auth/google"
  }

  const handleGithubSignIn = () => {
    window.location.href =
      "https://celerfi-developer-backend.onrender.com/v1/auth/github"
  }

  return (
    <AuthContainer
      title="Create your celerfi account"
      showProgress={false}
      showVisualAsset={true}
      titleWidth="w-[20.5rem]"
    >
      <div className="mt-6 flex flex-col gap-y-4">
        <form
          className="flex flex-col gap-y-4"
          onSubmit={handleMagicLinkRequest}
        >
          <div className="flex flex-col gap-y-2">
            <label htmlFor="email text-sm font-medium">Email Address</label>
            <div className="">
              <input
                name="email"
                id="email"
                type="email"
                value={email}
                onChange={handleInputChange}
                className={`${error ? "border-red-shade-1" : "border-dark-shade-2"} bg-grey-1 h-9 w-full rounded border border-solid px-2 outline-none`}
              />
              {error && <p className="text-red-shade-1 text-sm">{error}</p>}
            </div>
          </div>
          <Button
            fullWidth
            type="submit"
            disabled={!isValid}
            // className={`${isValid ? "" : "cursor-not-allowed bg-gray-400"}`}
          >
            {loading ? "Sending..." : "Send me a magic link"}
          </Button>
        </form>
        <section className="flex gap-x-1">
          <div className="bg-grey-2 h-[0.53px] flex-1 self-center" />
          <div className="text-xs">Or</div>
          <div className="bg-grey-2 h-[0.53px] flex-1 self-center" />
        </section>
        <section className="flex flex-col gap-y-2">
          <Button
            variant="secondary"
            className="rounded"
            onClick={handleGoogleSignIn}
          >
            <div className="flex justify-center gap-x-2.5">
              <Image
                src="/assets/icons/google_logo.svg"
                alt="Github logo"
                width={16}
                height={16}
              />
              <p className="text-xs"> Continue with Google</p>
            </div>
          </Button>
          <Button
            variant="secondary"
            className="rounded"
            onClick={handleGithubSignIn}
          >
            <div className="flex justify-center gap-x-2.5">
              <Image
                src="/assets/icons/github_logo.svg"
                alt="Github logo"
                width={16}
                height={16}
              />
              <p className="text-xs">Continue with Github</p>
            </div>
          </Button>
        </section>
      </div>
    </AuthContainer>
  )
}

export default SignupPage
