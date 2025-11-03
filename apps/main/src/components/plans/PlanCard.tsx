import { Button } from "@celerfi/ui"
import { useOnboardingStore } from "@/store/useOnboardingStore"

interface PlanCardProps {
  planName: string
  amount: number
  features: string[]
  planId: number
}

const PlanCard = ({ planName, amount, features, planId }: PlanCardProps) => {
  const { setPlanId, planId: selectedPlanId } = useOnboardingStore()
  return (
    <div className="border-dark-shade-4 bg-dark-shade-3 flex flex-col gap-y-4 rounded-2xl border border-solid pt-2.5 pr-2.5 pb-4 pl-2.5 sm:w-[23.125rem]">
      <section
        className={`border-dark-shade-4 pricing-card-header ${selectedPlanId === planId ? "selected" : ""} relative rounded-xl border border-solid px-6 pt-3.5 pb-6`}
      >
        <h2 className="text-[1.375rem] font-bold">{planName}</h2>
        {planName !== "Enterprise Plan" ? (
          <>
            <div className="text-[3.125rem] font-bold">${amount}</div>
            <p className="text-off-white-1">billed monthly</p>
          </>
        ) : (
          <div className="text-[3.125rem] font-bold">Custom</div>
        )}
      </section>
      <Button
        variant="selectedPlan"
        fullWidth
        onClick={() => setPlanId(planId)}
      >
        {selectedPlanId === planId ? "Selected" : "Select Plan"}
      </Button>
      <section>
        <div className="flex flex-col gap-y-2">
          {features.map((feature, index) => (
            <div className="flex gap-x-2" key={index}>
              <div className="flex h-2 w-2 self-center rounded-full bg-white" />
              <div>{feature}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default PlanCard
