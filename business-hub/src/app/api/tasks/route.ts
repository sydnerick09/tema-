import { NextResponse } from 'next/server'
import { getServerSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = getServerSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const [tasks, completedTasks] = await Promise.all([
    prisma.task.findMany({ orderBy: { order: 'asc' } }),
    prisma.completedTask.findMany({
      where: { userId: session.userId },
      select: { taskId: true },
    }),
  ])

  return NextResponse.json({
    tasks,
    completedIds: completedTasks.map(ct => ct.taskId),
  })
}
