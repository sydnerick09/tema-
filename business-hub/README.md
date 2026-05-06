# Business Hub 🚀

> **"Earning money by training AI and digital creation systems"**

A full-stack Next.js 14 App Router application for AI microtask earning with M-Pesa integration.

---

## Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 App Router, React Server Components |
| Styling | CSS Modules (scoped, per-page) |
| Auth | Custom JWT + HTTP-only cookies |
| Database | PostgreSQL via Prisma ORM |
| Payments | Paystack + M-Pesa |
| Deployment | Vercel |

---

## Quick Start

### 1. Clone & install

```bash
git clone <repo-url>
cd business-hub
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
# Fill in your DATABASE_URL, JWT_SECRET, PAYSTACK keys
```

### 3. Setup database

```bash
npx prisma db push
npx prisma db seed
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string (Neon/Supabase recommended) |
| `JWT_SECRET` | Secret for JWT signing (min 32 chars) |
| `NEXTAUTH_SECRET` | NextAuth secret |
| `PAYSTACK_SECRET_KEY` | Paystack live/test secret key |
| `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` | Paystack public key |
| `SIGNUP_BONUS_AMOUNT` | Signup bonus in KSh (default: 100) |

---

## API Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/auth/signup` | POST | Create account |
| `/api/auth/login` | POST | Sign in |
| `/api/auth/logout` | POST | Clear session |
| `/api/auth/me` | GET | Current user |
| `/api/auth/claim-bonus` | POST | Claim signup bonus |
| `/api/auth/assessment-done` | POST | Mark assessment complete |
| `/api/tasks` | GET | List tasks + completed IDs |
| `/api/submit-task` | POST | Submit task response |
| `/api/pay` | POST | Initialize payment |
| `/api/pay` | PUT | Paystack webhook |

---

## App Flow

```
Landing → Sign Up → Assessment (5 questions) → Results
       → Bonus Page (KSh 100) → Dashboard
       → Task Queue → Submit → Earn
       → Upgrade → Paystack/M-Pesa → Unlock all tasks
```

---

## Deployment on Vercel

1. Push to GitHub
2. Import to [Vercel](https://vercel.com)
3. Add all environment variables
4. Deploy — Vercel auto-detects Next.js

> **Note:** Prisma migrations run via `prisma db push` on Neon/Supabase before first deploy.

---

## Demo Mode

Without a Paystack key, the app runs in **demo mode** — payments auto-succeed and accounts are upgraded instantly. Perfect for testing.

---

## License

MIT
