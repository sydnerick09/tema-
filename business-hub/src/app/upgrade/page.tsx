'use client'

import { useRouter } from 'next/navigation'
import { PLANS } from '@/lib/tasks'
import styles from './upgrade.module.css'

export default function UpgradePage() {
  const router = useRouter()

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={() => router.back()}>← Back</button>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>◈</span>
          <span>Business Hub</span>
        </div>
      </div>

      <div className="container">
        <div className={styles.hero}>
          <div className="badge badge-accent">Choose Your Plan</div>
          <h1 className={styles.title}>Unlock Your Earning Potential</h1>
          <p className={styles.subtitle}>One-time upgrade fee. Access all tasks and maximize your earnings.</p>
        </div>

        <div className={styles.grid}>
          {PLANS.map((plan) => (
            <div key={plan.id} className={`${styles.planCard} ${plan.popular ? styles.popular : ''}`}>
              {plan.popular && <div className={styles.popularBadge}>⭐ Most Popular</div>}
              <div className={styles.planHeader}>
                <h2 className={styles.planName}>{plan.name}</h2>
                <div className={styles.planPrice}>
                  <span className={styles.currency}>KSh</span>
                  <span className={styles.amount}>{plan.price}</span>
                </div>
                <div className={styles.planEarnings} style={{ color: plan.color }}>
                  Up to KSh {plan.maxEarnings.toLocaleString()} earnings
                </div>
              </div>
              <ul className={styles.featureList}>
                {plan.features.map((feat) => (
                  <li key={feat} className={styles.featureItem}>
                    <span className={styles.featureCheck} style={{ color: plan.color }}>✓</span>
                    {feat}
                  </li>
                ))}
              </ul>
              <button
                className={styles.planBtn}
                style={{ background: plan.color, color: '#000' }}
                onClick={() => router.push(`/payment?plan=${plan.id}&price=${plan.price}`)}
              >
                Get {plan.name} →
              </button>
            </div>
          ))}
        </div>

        <p className={styles.guarantee}>🔒 Secure payment via Paystack · M-Pesa supported</p>
      </div>
    </div>
  )
}
