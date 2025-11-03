"use client"

import { useEffect, useState } from "react"
import { usePricing } from "@celerfi/hooks"
import { Button } from "@celerfi/ui"
import Image from "next/image"

import DeveloperPlans from "@/components/plans/DeveloperPlans"
import { type Plan } from "@/interfaces/pricing"
import BusinessPlans from "@/components/plans/BusinessPlans"
import CustomPlan from "@/components/plans/CustomPlan"
import { useOnboardingStore } from "@/store/useOnboardingStore"

type PlanType = "developer" | "business" | "custom"

const Pricing = () => {
  const [planCategoryActiveTab, setPlanCategoryActiveTab] =
    useState<PlanType>("developer")

  const [developerPlans, setDeveloperPlans] = useState<Plan[]>([])
  const [businessPlans, setBusinessPlans] = useState<Plan[]>([])
  const [customPlans, setCustomPlans] = useState<Plan[]>([])

  const { pricingPlans, error, isLoading } = usePricing()
  const { submitOnboarding } = useOnboardingStore()

  useEffect(() => {
    if (!pricingPlans) return

    const sortById = (a: Plan, b: Plan) => a.id - b.id

    const developerPlans: Plan[] = pricingPlans?.data
      .filter(pricingPlan =>
        ["free", "starter", "developer"].includes(pricingPlan.planType)
      )
      .sort(sortById)
    setDeveloperPlans(developerPlans)

    const businessPlans: Plan[] = pricingPlans?.data.filter(pricingPlan =>
      ["professional", "scale"].includes(pricingPlan.planType)
    )
    setBusinessPlans(businessPlans)

    const customPlan: Plan[] = pricingPlans?.data.filter(pricingPlan =>
      ["enterprise"].includes(pricingPlan.planType)
    )
    setCustomPlans(customPlan)
  }, [pricingPlans])

  const renderPlanCategory = (): React.ReactNode => {
    if (planCategoryActiveTab === "developer") {
      return <DeveloperPlans plans={developerPlans} />
    } else if (planCategoryActiveTab === "business") {
      return <BusinessPlans plans={businessPlans} />
    } else {
      return <CustomPlan plans={customPlans} />
    }
  }

  const renderPlans = (): React.ReactNode => {
    if (isLoading) {
      return (
        <div className="border-grey-1 border-t-brand-purple mx-auto h-10 w-10 animate-spin rounded-full border-[3px] border-solid" />
      )
    } else if (error) {
      return <div>Failed to fetch pricing data</div>
    } else {
      return (
        <div className="relative">
          <div className="border-dark-shade-4 bg-dark-shade-3 mx-auto w-fit rounded-full border border-solid p-1">
            <Button
              className={`rounded-full ${planCategoryActiveTab === "developer" ? "bg-grey-5" : "bg-transparent"} border-0`}
              onClick={() => setPlanCategoryActiveTab("developer")}
            >
              Developer
            </Button>
            <Button
              className={`rounded-full ${planCategoryActiveTab === "business" ? "bg-grey-5" : "bg-transparent"} border-0`}
              onClick={() => setPlanCategoryActiveTab("business")}
            >
              Business
            </Button>
            <Button
              className={`rounded-full ${planCategoryActiveTab === "custom" ? "bg-grey-5" : "bg-transparent"} border-0`}
              onClick={() => setPlanCategoryActiveTab("custom")}
            >
              Custom
            </Button>
          </div>
          <div className="mt-[2.125rem] flex justify-center">
            {renderPlanCategory()}
            {/* <DeveloperPlans plans={developerPlans} /> */}
          </div>
          <div className="border-dark-shade-4 sm:bg-dark-shade-1 bottom-0 left-0 z-50 mt-6 flex w-full justify-center border-solid px-4 sm:fixed sm:border-t-[0.09375rem] sm:py-6">
            <Button className="w-[21.875rem]" onClick={submitOnboarding}>
              Launch Workspace
            </Button>
          </div>
        </div>
      )
    }
  }

  return (
    <div className="bg-dark-shade-1 flex w-full flex-col pt-16 pb-6 sm:py-[7.625rem]">
      <header className="mx-auto w-[21.875rem]">
        <section className="flex flex-col gap-y-7">
          <div className="flex flex-col items-center">
            <Image
              src="/assets/icons/celerfi_logo_text.svg"
              alt="CelerFi logo"
              width={164}
              height={54}
            />
          </div>

          <h2 className="sm:w-20rem w-full text-center text-2xl/[36px] font-medium capitalize sm:text-[2.5rem]/[50px]">
            Let's get to know your project
          </h2>
        </section>
      </header>

      <div
        className={`mt-[4.375rem] flex-1 ${error || isLoading ? "flex items-center justify-center" : ""}`}
      >
        {renderPlans()}
      </div>
    </div>
  )
}

export default Pricing
