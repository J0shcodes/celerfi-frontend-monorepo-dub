export interface SubNavItem {
  title: string
  url: string
  icon: string
}

export interface NavItem {
  id: number
  title: string
  url?: string
  subNav?: SubNavItem[]
  icon: string
}
