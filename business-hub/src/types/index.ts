export interface User {
  id: string
  username: string
  phone: string
  walletBalance: number
  isPremium: boolean
  premiumPlan?: string | null
  assessmentDone: boolean
  bonusReceived: boolean
}

export interface Task {
  id: string
  title: string
  description: string
  reward: number
  category: string
  difficulty: string
  isFree: boolean
  order: number
}

export interface WalletTransaction {
  id: string
  userId: string
  amount: number
  type: 'credit' | 'debit'
  description: string
  reference?: string | null
  createdAt: Date
}

export interface Payment {
  id: string
  userId: string
  amount: number
  plan: string
  reference: string
  status: 'pending' | 'success' | 'failed'
  provider: string
  createdAt: Date
}

export interface Plan {
  id: string
  name: string
  price: number
  maxEarnings: number
  color: string
  popular?: boolean
  features: string[]
}
