# VitaYield — AI-Orchestrated RWA Yield Vaults on Solana

VitaYield is a demo-ready MVP for AI-assisted Real World Asset yield vaults on Solana. It combines a polished Next.js frontend with an Anchor smart contract scaffold that supports vault initialization, deposits, withdrawals, and rebalance signaling.

> Built for fast hackathon / bounty submission: judges can understand the product in 60 seconds, run the frontend quickly, and inspect a real Anchor program architecture.

## What is complete

- Premium Next.js + Tailwind dashboard
- Wallet adapter integration for Solana devnet
- Vault cards with RWA allocation, APY, risk, and deposit UI
- AI strategy dashboard with rebalance simulation
- Anchor program with vault state, deposit, withdraw, and rebalance instructions
- Architecture, security, and pitch deck outline documents
- Demo checklist and submission copy

## Repo structure

```txt
vitayield/
├── app/                         # Next.js frontend
├── programs/vitayield/          # Anchor program
├── docs/                        # Architecture and security docs
├── pitch-deck/                  # 10-slide pitch outline
└── README.md
```

## Frontend quick start

```bash
cd app
npm install
npm run dev
```

Open `http://localhost:3000`.

## Anchor quick start

```bash
cd programs/vitayield
anchor keys list
# replace declare_id! in src/lib.rs and Anchor.toml with your generated program id
anchor build
anchor deploy --provider.cluster devnet
anchor test --skip-deploy
```

## Demo flow

1. Open the app.
2. Connect Phantom on devnet.
3. Show the AI Strategy Engine, projected APY, risk score, and allocation logic.
4. Click **Run AI Rebalance** to show the rebalance simulation.
5. Open vault cards and show deposit UX.
6. Explain that the frontend is demo-mode while the Anchor program contains the on-chain vault logic ready for devnet wiring.

## Suggested submission description

VitaYield is an AI-orchestrated RWA yield vault protocol on Solana. The product gives users simple access to diversified, tokenized real-world yield strategies while an AI strategy layer monitors allocation, risk, and projected APY. The MVP includes a production-style frontend, devnet-ready Anchor vault program, rebalance signaling, security docs, and a clear path to oracle-backed allocation automation.

## Important note

This MVP is not audited and does not custody real assets in production. Use devnet only until audit, oracle integrations, and production custody controls are complete.
