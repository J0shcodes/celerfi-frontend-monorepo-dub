import { create } from "zustand"
import { persist } from "zustand/middleware"

import { apiClient } from "@celerfi/api-client"
import { OnboardingInfo } from "@/schemas/auth-schemas"
import { handleApiError } from "@celerfi/utils"

interface OnBoardingState extends OnboardingInfo {
  organizationName: string
  projectType: string
  expectedMonthlyRequests: number
  planId: number
  progress: number

  setOrganizationName: (name: string) => void
  setProjectType: (type: string) => void
  setExpectedMonthlyRequests: (value: number) => void
  setPlanId: (id: number) => void
  setProgress: (progress: number) => void

  clearOnboarding: () => void
  submitOnboarding: () => void
}

export const useOnboardingStore = create<OnBoardingState>()(
  persist(
    (set, get) => ({
      organizationName: "",
      projectType: "",
      expectedMonthlyRequests: 500000,
      planId: 1,
      progress: 1,

      setOrganizationName: organizationName => set({ organizationName }),
      setProjectType: projectType => set({ projectType }),
      setExpectedMonthlyRequests: expectedMonthlyRequests =>
        set({ expectedMonthlyRequests }),
      setPlanId: planId => set({ planId }),
      setProgress: progress => set({ progress: progress++ }),

      clearOnboarding: () =>
        set({
          organizationName: "",
          projectType: "",
          expectedMonthlyRequests: 500000,
          planId: undefined,
        }),

      submitOnboarding: async () => {
        const {
          organizationName,
          projectType,
          expectedMonthlyRequests,
          planId,
          clearOnboarding,
        } = get()

        const payload = {
          organizationName,
          projectType,
          expectedMonthlyRequests,
          planId,
        }

        try {
          await apiClient.post("onboarding", {}, payload)
          clearOnboarding()
          window.location.replace("http://localhost:3001")
        } catch (error) {
          handleApiError(error)
        }
      },
    }),
    { name: "onboarding-store" }
  )
)
