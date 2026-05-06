'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { PLANS } from '@/lib/tasks'
import styles from './payment.module.css'

export default function PaymentPage() {
  const router = useRouter()
  const params = useSearchParams()
  const planId = params.get('plan') || ''
  const price = parseInt(params.get('price') || '0')
  const plan = PLANS.find(p => p.id === planId)

  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [step, setStep] = useState<'details' | 'processing' | 'success'>('details')

  const handlePay = async () => {
    if (!phone.match(/^\+254[17]\d{8}$/)) {
      setError('Enter valid M-Pesa number (+254...)'); return
    }
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: planId, amount: price, phone }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error || 'Payment failed'); setLoading(false); return }
      setStep('processing')
      setTimeout(() => setStep('success'), 3000)
    } catch {
      setError('Network error. Please try again.'); setLoading(false)
    }
  }

  if (!plan) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div>Plan not found. <a href="/upgrade" style={{ color: 'var(--accent)' }}>Go back</a></div>
    </div>
  )

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {step === 'details' && (
          <>
            <div className={styles.logo}>
              <span style={{ color: 'var(--accent)' }}>◈</span> Business Hub
            </div>
            <h1 className={styles.title}>Complete Payment</h1>
            <div className={styles.summary}>
              <div className={styles.summaryRow}>
                <span>Plan</span>
                <strong>{plan.name}</strong>
              </div>
              <div className={styles.summaryRow}>
                <span>Amount</span>
                <strong style={{ color: plan.color }}>KSh {plan.price}</strong>
              </div>
              <div className={styles.summaryRow}>
                <span>Max Earnings</span>
                <strong>KSh {plan.maxEarnings.toLocaleString()}</strong>
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>M-Pesa Phone Number</label>
              <input
                className="input-field"
                placeholder="+254712345678"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <span className={styles.hint}>Enter the number to charge via M-Pesa</span>
            </div>
            {error && <p className={styles.error}>{error}</p>}
            <button className="btn-primary" style={{ width: '100%', padding: '16px' }} onClick={handlePay} disabled={loading}>
              {loading ? 'Processing...' : `Pay KSh ${plan.price} via M-Pesa`}
            </button>
            <p className={styles.secure}>🔒 Secured by Paystack</p>
          </>
        )}

        {step === 'processing' && (
          <div className={styles.processing}>
            <div className={styles.processingSpinner} />
            <h2>Processing Payment</h2>
            <p>Check your phone for M-Pesa prompt...</p>
          </div>
        )}

        {step === 'success' && (
          <div className={styles.success}>
            <div className={styles.successIcon}>🎉</div>
            <h2>Payment Successful!</h2>
            <p>Your account has been upgraded to <strong>{plan.name}</strong>. All tasks are now unlocked!</p>
            <button className="btn-primary" style={{ width: '100%', marginTop: '24px' }} onClick={() => router.push('/dashboard')}>
              Go to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
