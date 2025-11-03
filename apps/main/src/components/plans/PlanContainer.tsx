const PlanContainer = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col gap-y-3 sm:flex-row sm:gap-x-[1.125rem]">
      {children}
    </div>
  )
}

export default PlanContainer
