"use client"

import Image from "next/image"

import { useOnboardingStore } from "@/store/useOnboardingStore"

const OnboardingProgress = () => {
  const { progress } = useOnboardingStore()

  return (
    <section className="flex justify-between px-5 py-4 text-sm">
      <div className="">1. Project Information</div>
      <Image
        src="/assets/icons/onboarding-arrow.svg"
        alt="arrow"
        width={16}
        height={16}
      />
      <div className={`${progress === 2 ? "" : "text-grey-3"}`}>
        2. Plan Selection
      </div>
    </section>
  )
}

export default OnboardingProgress
