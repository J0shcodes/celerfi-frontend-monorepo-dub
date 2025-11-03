"use client"

import { useRouter } from "next/navigation"
import { Button } from "@celerfi/ui"

import AuthContainer from "@/components/auth/AuthContainer"
import { useOnboardingStore } from "@/store/useOnboardingStore"
import { useState } from "react"
import { type OnboardingInfo, onboardingSchema } from "@/schemas/auth-schemas"
import AuthGuard from "@/components/auth/AuthGuard"

const Onboarding = () => {
  const {
    organizationName,
    setOrganizationName,
    projectType,
    setProjectType,
    expectedMonthlyRequests,
    setExpectedMonthlyRequests,
    setProgress,
  } = useOnboardingStore()

  const [errors, setErrors] = useState<
    Partial<Record<keyof OnboardingInfo, string>>
  >({})

  const router = useRouter()

  const collectOnboardingInfo = () => {
    const result = onboardingSchema.safeParse({
      organizationName,
      projectType,
      expectedMonthlyRequests,
    })

    if (!result.success) {
      const fieldErrors: Record<string, string> = {}
      result.error.issues.forEach(err => {
        const fieldName = err.path[0] as keyof OnboardingInfo
        fieldErrors[fieldName] = err.message
      })
      setErrors(fieldErrors)
      return
    }

    // console.log("Valid onboarding data:", result.data)
    setErrors({})
    setProgress(2)
    router.push("/auth/onboarding/pricing")
  }

  return (
    <AuthGuard>
      <AuthContainer
        title="Let's get to know your project"
        titleWidth="21.875rem"
        showProgress
      >
        <form className="mt- bg-red-5 w-full">
          <div className="mb-8 flex flex-col gap-y-4">
            <div className="flex flex-col gap-y-2">
              <label htmlFor="email text-sm font-medium">
                Organization Name
              </label>
              <div className="">
                <input
                  name="organizationName"
                  id="organizationName"
                  value={organizationName}
                  className={`${errors.organizationName ? "border-red-shade-1" : "border-dark-shade-2"} bg-grey-1 h-9 w-full rounded border border-solid px-2 text-sm outline-none`}
                  onChange={e => setOrganizationName(e.target.value)}
                />
                {errors.organizationName && (
                  <p className="text-red-shade-1 text-sm">
                    {errors.organizationName}
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-y-2">
              <label htmlFor="email text-sm font-medium">
                What are you building?
              </label>
              <div className="">
                <select
                  name="projectType"
                  id="projectType"
                  value={projectType}
                  onChange={e => setProjectType(e.target.value)}
                  className={`${errors.projectType ? "border-red-shade-1" : "border-dark-shade-2"} bg-grey-1 px-2" h-9 w-full rounded border border-solid text-sm`}
                >
                  <option value="" disabled hidden>
                    Select a project type
                  </option>
                  <option value="Dex Aggregator">Dex Aggregator</option>
                  <option value="Trading Bot">Trading bot</option>
                  <option value="Trading Terminal">Trading terminal</option>
                  <option value="Supply Chain">Supply chain</option>
                  <option value="Others">Others</option>
                </select>
                {errors.projectType && (
                  <p className="text-red-shade-1 text-sm">
                    {errors.projectType}
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-y-2">
              <label htmlFor="email text-sm font-medium">
                What's your expected monthly request volume
              </label>
              <div className="">
                <select
                  name="requestVolume"
                  id="requestVolume"
                  value={expectedMonthlyRequests}
                  onChange={e =>
                    setExpectedMonthlyRequests(Number(e.target.value))
                  }
                  className={`${errors.expectedMonthlyRequests ? "border-red-shade-1" : "border-dark-shade-2"} bg-grey-1 h-9 w-full rounded border border-solid px-2 text-sm`}
                >
                  <option value={500000}>100k - 500k</option>
                  <option value={1000000}>500k - 1M</option>
                  <option value={1500000}>1.5M - 2M</option>
                  <option value={2000000}>2M - 2.5M</option>
                  <option value={2500000}>2.5M - 3M</option>
                  <option value={3000000}>3M - above</option>
                </select>
                {errors.expectedMonthlyRequests && (
                  <p className="text-red-shade-1 text-sm">
                    {errors.expectedMonthlyRequests}
                  </p>
                )}
              </div>
            </div>
          </div>
          <Button fullWidth type="button" onClick={collectOnboardingInfo}>
            Continue
          </Button>
        </form>
      </AuthContainer>
    </AuthGuard>
  )
}

export default Onboarding
