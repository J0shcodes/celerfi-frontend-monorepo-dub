import { type FC } from "react"
import { useTabStore } from "@/store/UseTabStore"
import clsx from "clsx"

type TabOption = {
  label: string
  value: string
}

interface TabNavProps {
  page: "analytics"
  tabs: TabOption[]
}

// interface TabNavProps {
//   advanceAnalyticsComponents: string
//   setAdvanceAnalyticsComponent: Dispatch<SetStateAction<string>>
// }

const TabNav: FC<TabNavProps> = ({ page, tabs }) => {
  const currentTab = useTabStore(state => state.tabs[page])
  const setTab = useTabStore(state => state.setTab)

  return (
    <div className="border-dark-shade-2 flex gap-2.5 border-b border-solid px-4">
      {tabs.map(tab => (
        <button
          //   className={`cursor-pointer px-6 py-4 text-sm font-medium capitalize ${advanceAnalyticsComponents === item ? "border-b border-solid" : "text-blue-shade-2"}`}
          key={tab.value}
          onClick={() => setTab(page, tab.value)}
          className={clsx(
            "cursor-pointer px-6 py-4 text-sm font-medium capitalize",
            currentTab === tab.value
              ? "border-b border-solid"
              : "text-blue-shade-2"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export default TabNav
