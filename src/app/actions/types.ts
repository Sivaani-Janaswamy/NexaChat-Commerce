// TypeScript interfaces for robust type safety

export interface CartItem {
  productId: string
  quantity: number
}

export interface UserPreferences {
  history: Array<{
    productId: string
    type: string
    time: string
  }>
}

export interface UserPersona {
  tone: string
  language: string
}
