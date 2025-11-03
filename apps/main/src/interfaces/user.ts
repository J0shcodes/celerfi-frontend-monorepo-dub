export interface UserResponse {
  data: User
  message: string
  status: string
}

export interface User {
  id: string
  email: string
  organizationId: string
  role: string
  permissions: string[]
  name: string
  emailVerifiedAt: string
  accountStatus: string
  createdAt: string
  organization: Organization
}

export interface Organization {
  id: string
  name: string
  slug: string
  onboardingCompletedAt: string | null
  createdAt: string
}
