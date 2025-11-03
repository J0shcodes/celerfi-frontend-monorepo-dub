import { create } from "zustand"

type TabPages = "analytics"

type TabStore = {
  tabs: Record<TabPages, string>
  setTab: (page: TabPages, tab: string) => void
  getTab: (page: TabPages) => string
}

export const useTabStore = create<TabStore>()((set, get) => ({
  tabs: {
    analytics: "by-chain",
  },
  setTab: (page, tab) =>
    set(state => ({
      tabs: {
        ...state.tabs,
        [page]: tab,
      },
    })),
  getTab: page => get().tabs[page],
}))
