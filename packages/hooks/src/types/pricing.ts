export interface PricingResponse {
  data: Plan[]
  message: string
  status: "success" | "error"
}

export interface Plan {
  id: number
  planName: string
  planType: string
  description: string
  basePrice: number
  pricePerSeat: number
  billingPeriod: "month" | "year"
  billingFrequency: "monthly" | "yearly"
  features: string[]
  pricingTiers: PricingTier[]
  isFeatured: boolean
  isSelected: boolean
  isActive: boolean
  sortOrder: number
  createdAt: string
}

export interface PricingTier {
  name: string
  seats: number
  pricePerSeat: number
  totalPrice: number
}
