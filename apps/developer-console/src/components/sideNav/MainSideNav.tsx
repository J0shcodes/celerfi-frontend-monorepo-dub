"use client"

import { useState, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { useSideNavStore } from "@/store/useSideNavStore"
import SubNav from "./SubSideNav"

// import SubSideNav from "./SubSideNav"
import { type NavItem } from "@/interfaces/navItem"

const sideNavData: NavItem[] = [
  {
    id: 1,
    title: "Dashboard",
    url: "/",
    icon: "/assets/icons/side-nav/home.svg",
  },
  {
    id: 2,
    title: "Projects",
    url: "/projects",
    icon: "/assets/icons/side-nav/hierarchy.svg",
  },
  {
    id: 3,
    title: "Analytics",
    url: "/analytics",
    icon: "/assets/icons/side-nav/chart.svg",
  },
  {
    id: 4,
    title: "Alerts",
    url: "/alerts",
    icon: "/assets/icons/side-nav/alarm.svg",
  },
  {
    id: 5,
    title: "Billing",
    url: "/billing",
    icon: "/assets/icons/side-nav/home.svg",
  },
  {
    id: 6,
    title: "Team",
    url: "/team",
    icon: "/assets/icons/side-nav/people.svg",
  },
  {
    id: 7,
    title: "Settings",
    subNav: [],
    icon: "/assets/icons/side-nav/setting.svg",
  },
]

const MainSideNav = () => {
  const [openNavs, setOpenNavs] = useState<Record<string, boolean>>({
    Dashboard: true, // Initialize with Dashboard open
  })

  // State to track animation heights
  const [subNavHeights, setSubNavHeights] = useState<Record<string, number>>({})

  const { isExpanded } = useSideNavStore()

  const pathName = usePathname()

  const toggleNav = useCallback((title: string) => {
    // Toggle the open state for this specific nav item only
    setOpenNavs(prev => ({
      ...prev,
      [title]: !prev[title],
    }))
  }, [])

  return (
    <ul className="space-y-1">
      {sideNavData.map(item => (
        <li key={item.id} className="rounded-lg">
          {!item.subNav ? (
            <div
              className={`flex justify-between rounded-lg p-2 ${pathName === item.url ? "bg-blue-shade-3" : ""}`}
            >
              <Link href={item.url ? item.url : ""} className="">
                <div className="flex gap-x-2 text-sm">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={20}
                    height={20}
                  />
                  {isExpanded && <p className="font-medium">{item.title}</p>}
                </div>
              </Link>
              {item.title === "Alerts" && isExpanded && (
                <div className="bg-blue-shade-3 rounded-full px-2">1</div>
              )}
            </div>
          ) : (
            <>
              <button
                className={`bg-red-5 flex w-full cursor-pointer justify-between rounded-lg p-2 ${pathName.includes(item.title.toLowerCase()) ? "bg-blue-shade-3" : ""}`}
                onClick={() => toggleNav(item.title)}
              >
                <div className="flex gap-x-2 text-sm">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={20}
                    height={20}
                  />
                  {isExpanded && <p className="font-medium">{item.title}</p>}
                </div>
                {isExpanded && (
                  <svg
                    className={`flex h-4 w-4 flex-col self-center transition-transform duration-300 ${
                      openNavs[item.title] ? "rotate-90" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="#939db8"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7" // Right-facing chevron
                    />
                  </svg>
                )}
              </button>
              <div
                className="overflow-hidden transition-all duration-300 ease-in-out"
                style={{
                  maxHeight: openNavs[item.title]
                    ? `${subNavHeights[item.title] || 500}px` // Use measured height or fallback
                    : "0px",
                  opacity: openNavs[item.title] ? 1 : 0,
                }}
              >
                <SubNav
                  setSubNavHeights={setSubNavHeights}
                  title={item.title}
                  subNavData={item.subNav}
                />
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  )
}

export default MainSideNav
