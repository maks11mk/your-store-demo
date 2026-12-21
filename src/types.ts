export const CATEGORIES = ['Взуття', 'Одяг', 'Сумки', 'Аксесуари'] as const
export type Category = (typeof CATEGORIES)[number]

export const ONE_SIZE = 'ONE SIZE'

export interface Product {
  id: string
  brand: string
  name: string
  category: Category
  status: 'В наявності' | 'Під замовлення'
  /** Вкажіть одну з цін (друга порахується за курсом) або обидві */
  priceUah?: number
  priceEur?: number
  sizes: string[]
  image: string
  description: string
}
