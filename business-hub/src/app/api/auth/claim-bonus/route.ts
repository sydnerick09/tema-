import { NextResponse } from 'next/server'
import { getServerSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

const BONUS_AMOUNT = parseInt(process.env.SIGNUP_BONUS_AMOUNT || '100')

export async function POST() {
  const session = getServerSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const user = await prisma.user.findUnique({ where: { id: session.userId } })
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })
  if (user.bonusReceived) return NextResponse.json({ message: 'Bonus already claimed' })

  await prisma.$transaction([
    prisma.user.update({
      where: { id: session.userId },
      data: { walletBalance: { increment: BONUS_AMOUNT }, bonusReceived: true },
    }),
    prisma.walletTransaction.create({
      data: {
        userId: session.userId,
        amount: BONUS_AMOUNT,
        type: 'credit',
        description: 'Signup bonus',
      },
    }),
  ])

  return NextResponse.json({ success: true, bonus: BONUS_AMOUNT })
}
