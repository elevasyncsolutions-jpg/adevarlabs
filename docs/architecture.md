# VitaYield Architecture

## System overview

VitaYield has three layers:

1. **Frontend experience** — Next.js dashboard for wallet connection, vault discovery, deposit UX, and AI rebalance visibility.
2. **On-chain settlement layer** — Anchor program that owns vault state, token deposits, withdrawals, pause controls, and rebalance event records.
3. **AI strategy layer** — Off-chain strategy service that calculates allocation proposals from RWA APYs, liquidity, risk, and oracle inputs, then records a hashed allocation on-chain.

## Current MVP state

The frontend is demo-mode and production-styled. It can connect a devnet wallet and simulate deposit/rebalance flows. The Anchor program is included and can be deployed after replacing the placeholder program ID with the local generated ID.

## Future production integrations

- Pyth / Switchboard oracle feeds
- Tokenized RWA issuers
- Kamino / Drift / native Solana yield integrations
- Timelocked governance for allocation changes
- Merkle or hash-based proof of AI allocation decisions
- Risk engine with issuer concentration limits

## Vault flow

```txt
User wallet -> frontend -> Anchor instruction -> vault PDA -> token vault account
AI engine -> allocation proposal -> risk checks -> record_rebalance event
```

## Why Solana

- Low transaction cost for frequent rebalance records
- Fast settlement for strategy changes
- Strong DeFi liquidity layer
- Anchor development framework reduces smart contract boilerplate
