import { User } from "./user"

export interface AuthResponse {
  data: AuthData
  message: string
  status: string
}

export interface AuthData {
  sessionToken: string
  user: User
}
