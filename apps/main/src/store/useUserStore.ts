import { create } from "zustand"
import { persist } from "zustand/middleware"

type UserState = {
  email: string
  setEmail: (email: string | undefined) => void
  clearEmail: () => void
  loading: boolean
  setLoading: (loading: boolean) => void
}

export const useUserStore = create<UserState>()(
  persist(
    set => ({
      email: "",
      setEmail: email => set({ email }),
      clearEmail: () => set({ email: "" }),
      loading: false,
      setLoading: loading => set({ loading }),
    }),
    { name: "user-storage" }
  )
)
