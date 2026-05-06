import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function POST(req: NextRequest) {
  const session = getServerSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { taskId, response } = await req.json()

  if (!taskId || !response?.trim()) {
    return NextResponse.json({ error: 'Task ID and response are required' }, { status: 400 })
  }

  const [user, task] = await Promise.all([
    prisma.user.findUnique({ where: { id: session.userId } }),
    prisma.task.findUnique({ where: { id: taskId } }),
  ])

  if (!user || !task) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  // Check if already completed
  const alreadyDone = await prisma.completedTask.findUnique({
    where: { userId_taskId: { userId: session.userId, taskId } },
  })
  if (alreadyDone) return NextResponse.json({ error: 'Task already completed' }, { status: 409 })

  // Check premium for non-free tasks
  if (!task.isFree && !user.isPremium) {
    return NextResponse.json({ error: 'Upgrade required to access this task' }, { status: 403 })
  }

  // Check free task limit for non-premium
  if (task.isFree && !user.isPremium) {
    const freeCompleted = await prisma.completedTask.count({
      where: {
        userId: session.userId,
        task: { isFree: true },
      },
    })
    if (freeCompleted >= 1) {
      return NextResponse.json({ error: 'Free task limit reached. Upgrade to continue.' }, { status: 403 })
    }
  }

  const [completed, updatedUser] = await prisma.$transaction([
    prisma.completedTask.create({
      data: { userId: session.userId, taskId, response, reward: task.reward },
    }),
    prisma.user.update({
      where: { id: session.userId },
      data: { walletBalance: { increment: task.reward } },
    }),
    prisma.walletTransaction.create({
      data: {
        userId: session.userId,
        amount: task.reward,
        type: 'credit',
        description: `Task reward: ${task.title}`,
      },
    }),
  ] as any)

  return NextResponse.json({
    success: true,
    reward: task.reward,
    newBalance: (updatedUser as any).walletBalance,
  })
}
