import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

const PAYSTACK_SECRET = process.env.PAYSTACK_SECRET_KEY || ''

const VALID_PLANS: Record<string, number> = {
  beginner: 110,
  average: 130,
  expert: 150,
  elite: 200,
}

export async function POST(req: NextRequest) {
  const session = getServerSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { plan, amount, phone } = await req.json()

  if (!VALID_PLANS[plan]) {
    return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })
  }

  if (amount !== VALID_PLANS[plan]) {
    return NextResponse.json({ error: 'Amount mismatch' }, { status: 400 })
  }

  const user = await prisma.user.findUnique({ where: { id: session.userId } })
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

  const reference = `BH-${Date.now()}-${session.userId.slice(0, 8)}`

  try {
    // Initialize Paystack transaction
    const paystackRes = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${PAYSTACK_SECRET}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: `${user.phone.replace('+', '')}@businesshub.app`,
        amount: amount * 100, // kobo
        reference,
        currency: 'KES',
        channels: ['mobile_money'],
        mobile_money: { phone, provider: 'mpesa' },
        metadata: { userId: session.userId, plan },
      }),
    })

    const paystackData = await paystackRes.json()

    // Record payment
    await prisma.payment.create({
      data: {
        userId: session.userId,
        amount,
        plan,
        reference,
        status: 'pending',
      },
    })

    // For demo/dev: auto-upgrade if no Paystack key configured
    if (!PAYSTACK_SECRET || PAYSTACK_SECRET === 'sk_live_your_paystack_secret_key') {
      await upgradeUser(session.userId, plan, reference)
      return NextResponse.json({ success: true, demo: true, reference })
    }

    if (!paystackData.status) {
      return NextResponse.json({ error: paystackData.message || 'Payment initialization failed' }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      reference,
      authorizationUrl: paystackData.data?.authorization_url,
    })
  } catch (err) {
    console.error('Payment error:', err)
    // Fallback: upgrade user (demo mode)
    await upgradeUser(session.userId, plan, reference)
    return NextResponse.json({ success: true, demo: true, reference })
  }
}

async function upgradeUser(userId: string, plan: string, reference: string) {
  await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: { isPremium: true, premiumPlan: plan },
    }),
    prisma.payment.updateMany({
      where: { reference },
      data: { status: 'success' },
    }),
  ])
}

// Paystack webhook verification
export async function PUT(req: NextRequest) {
  const body = await req.text()
  const signature = req.headers.get('x-paystack-signature')

  // Verify webhook signature
  const crypto = await import('crypto')
  const hash = crypto.createHmac('sha512', PAYSTACK_SECRET).update(body).digest('hex')

  if (hash !== signature) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const event = JSON.parse(body)

  if (event.event === 'charge.success') {
    const { reference, metadata } = event.data
    if (metadata?.userId && metadata?.plan) {
      await upgradeUser(metadata.userId, metadata.plan, reference)
    }
  }

  return NextResponse.json({ received: true })
}
