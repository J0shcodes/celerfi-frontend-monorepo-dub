import { create } from "zustand"

type SideNavStore = {
  isExpanded: boolean
  toggleSideNavWidth: () => void
}

export const useSideNavStore = create<SideNavStore>()(set => ({
  isExpanded: true,
  toggleSideNavWidth: () => set(state => ({ isExpanded: !state.isExpanded })),
}))
