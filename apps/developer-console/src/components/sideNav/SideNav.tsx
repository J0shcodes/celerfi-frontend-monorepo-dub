"use client"

import Image from "next/image"

import MainSideNav from "./MainSideNav"
import { useSideNavStore } from "@/store/useSideNavStore"

const SideNav = () => {
  const { isExpanded, toggleSideNavWidth } = useSideNavStore()

  return (
    <aside
      className={`font-inter bg-dark-shade-1 border-blue-shade-3 no-scrollbar fixed top-0 left-0 h-full ${isExpanded ? "w-[18.4%]" : "w-[4%]"} overflow-y-scroll border-r border-solid text-sm transition-all duration-500 ease-in-out`}
    >
      <header className="p-3">
        <div className="flex justify-between p-3">
          {isExpanded ? (
            <Image
              src="/assets/icons/celerfi-logo.svg"
              alt="CelerFi logo"
              width={90}
              height={24}
            />
          ) : (
            <button className="cursor-pointer" onClick={toggleSideNavWidth}>
              <Image
                src="/assets/icons/celerfi-logo-1.svg"
                alt="CelerFi logo"
                width={51}
                height={60}
              />
            </button>
          )}
          {isExpanded && (
            <button
              className="flex cursor-pointer flex-col self-center"
              onClick={toggleSideNavWidth}
            >
              <Image
                src="/assets/icons/side-nav/sidebar-left.svg"
                alt="Sidebar left icon"
                width={20}
                height={20}
              />
            </button>
          )}
        </div>
      </header>
      <nav className="mt-5 px-5">
        <MainSideNav />
      </nav>
    </aside>
  )
}

export default SideNav
