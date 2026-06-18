# Whopper

The operating system for earning online. An AI-verified task marketplace where businesses post work, workers complete it, AI reviews submissions, and crypto settles payment.

## How it works

- **Businesses** create tasks with the AI-assisted builder, fund escrow with USDC on Base, and release payment on approval.
- **Workers** browse the marketplace, claim tasks matched to their skills, submit work, and get paid on-chain.
- **AI** scores every submission in seconds so reviews move fast.

## Features

- Live marketplace feed with task discovery and filtering
- Worker and business dashboards (earnings, escrow, active work)
- Wallet sign-in via Privy
- On-chain escrow and USDC payouts on Base

## Tech stack

Next.js 16 · React 19 · Supabase · Privy · Frosted UI · Tailwind CSS · viem

## Getting started

```bash
npm install
cp .env.example .env
# Copy client vars from .env.example into .env.client
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | TypeScript check |
