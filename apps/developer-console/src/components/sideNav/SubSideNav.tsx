"use client"

import {
  type Dispatch,
  type SetStateAction,
  type FC,
  useEffect,
  useRef,
} from "react"
import Link from "next/link"

import { type SubNavItem } from "@/interfaces/navItem"

interface SubSideNavProps {
  subNavData: SubNavItem[]
  setSubNavHeights: Dispatch<SetStateAction<Record<string, number>>>
  title: string
}

const SubNav: FC<SubSideNavProps> = ({
  // subNavData,
  setSubNavHeights,
  title,
}) => {
  const subNavRefs = useRef<Record<string, HTMLUListElement | null>>({})

  useEffect(() => {
    // Initialize height measurements
    const heights: Record<string, number> = {}
    Object.keys(subNavRefs.current).forEach(title => {
      if (subNavRefs.current[title]) {
        heights[title] = subNavRefs.current[title].scrollHeight
      }
    })
    setSubNavHeights(heights)
  }, [setSubNavHeights])

  return (
    <ul
      ref={el => {
        subNavRefs.current[title] = el
      }}
    >
      <Link className="" href="/settings">
        Sub nav
      </Link>
    </ul>
  )
}

export default SubNav
