import { LoadingSpinner } from "./LoadingSpinner"

export const LoadingScreen = () => {
  return (
    <div className="bg-dark-shade-1 flex w-full items-center justify-center text-center">
      <LoadingSpinner className="w-20" />
    </div>
  )
}
