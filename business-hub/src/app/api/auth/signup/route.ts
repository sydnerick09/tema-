import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/db'
import { signToken, setAuthCookie } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const { username, phone, password } = await req.json()

    if (!username || !phone || !password) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }

    const phoneRegex = /^\+254[17]\d{8}$/
    if (!phoneRegex.test(phone)) {
      return NextResponse.json({ error: 'Invalid Kenyan phone number format' }, { status: 400 })
    }

    if (password.length < 8) {
      return NextResponse.json({ error: 'Password must be at least 8 characters' }, { status: 400 })
    }

    const existing = await prisma.user.findFirst({
      where: { OR: [{ username }, { phone }] },
    })

    if (existing) {
      return NextResponse.json({
        error: existing.username === username ? 'Username already taken' : 'Phone number already registered',
      }, { status: 409 })
    }

    const passwordHash = await bcrypt.hash(password, 12)

    const user = await prisma.user.create({
      data: { username, phone, passwordHash },
    })

    const token = signToken({ userId: user.id, username: user.username, isPremium: false })
    setAuthCookie(token)

    return NextResponse.json({ success: true, userId: user.id })
  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
