"use client"

import Header from "./Header"
import { useSideNavStore } from "@/store/useSideNavStore"

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const { isExpanded } = useSideNavStore()

  return (
    <main
      className={`${isExpanded ? "ml-[18.4%]" : "ml-[4%]"} h-screen transition-all duration-600 ease-in-out`}
    >
      <Header />
      <div className="px-10 pt-6 pb-[4.6875rem]">{children}</div>
    </main>
  )
}

export default MainLayout
