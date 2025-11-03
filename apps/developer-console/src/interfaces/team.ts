export interface TeamMembersResponse {
  data: TeamMember[]
  message: string
  status: string
}

export interface TeamMember {
  id: string
  email: string
  name: string
  role: string
  status: string
  emailVerifiedAt: string
  createdAt: string
}
