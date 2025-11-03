import type { Plan } from "@/interfaces/pricing"
import PlanCard from "./PlanCard"
import PlanContainer from "./PlanContainer"

const DeveloperPlans = ({ plans }: { plans: Plan[] }) => {
  return (
    <PlanContainer>
      {plans.map(plan => (
        <PlanCard
          key={plan.planName}
          planName={plan.planName}
          amount={plan.basePrice}
          features={plan.features}
          planId={plan.id}
        />
      ))}
    </PlanContainer>
  )
}

export default DeveloperPlans
