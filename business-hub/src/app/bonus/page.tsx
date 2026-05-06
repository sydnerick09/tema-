'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './bonus.module.css'

export default function BonusPage() {
  const router = useRouter()
  const [balance, setBalance] = useState(0)

  useEffect(() => {
    // Animate balance counter
    const target = 100
    const duration = 1500
    const start = Date.now()
    const timer = setInterval(() => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setBalance(Math.round(target * eased))
      if (progress >= 1) clearInterval(timer)
    }, 16)

    // Claim the bonus
    fetch('/api/auth/claim-bonus', { method: 'POST' }).catch(() => {})

    return () => clearInterval(timer)
  }, [])

  return (
    <div className={styles.page}>
      <div className={styles.particles}>
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className={styles.particle}
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className={styles.card}>
        <div className={styles.bonusIcon}>🎁</div>
        <div className={styles.notification}>Welcome Bonus</div>
        <h1 className={styles.title}>You received</h1>
        <div className={styles.amount}>
          <span className={styles.currency}>KSh</span>
          <span className={styles.number}>{balance}</span>
        </div>
        <p className={styles.desc}>
          Your signup bonus has been credited to your wallet. Start completing tasks to earn more!
        </p>
        <div className={styles.walletCard}>
          <span className={styles.walletLabel}>Current Balance</span>
          <span className={styles.walletBalance}>KSh {balance.toLocaleString()}</span>
        </div>
        <button
          className="btn-primary"
          style={{ width: '100%', marginTop: '24px' }}
          onClick={() => router.push('/dashboard')}
        >
          Go to Dashboard →
        </button>
      </div>
    </div>
  )
}
