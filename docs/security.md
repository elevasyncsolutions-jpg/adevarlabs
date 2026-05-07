# VitaYield Security Notes

## MVP controls included

- PDA-based vault identity using `vault` seed + vault name
- Explicit authority stored on vault state
- Admin-only pause and rebalance-record instructions
- Amount validation for deposits and withdrawals
- Overflow-safe accounting with checked math
- Event emission for monitoring deposits, withdrawals, pause updates, and rebalance records

## Known MVP limitations

- Not audited
- Token vault account constraints should be tightened for production
- No share accounting / receipt token system yet
- No oracle verification yet
- No timelock or multisig controls yet
- Frontend currently simulates instructions until IDL + deployed program ID are connected

## Production hardening checklist

1. Add vault share mint and pro-rata withdrawal accounting.
2. Add mint constraints to user/vault token accounts.
3. Add issuer and strategy allowlists.
4. Add timelocked authority for rebalance execution.
5. Add multisig upgrade authority.
6. Integrate oracle feeds with freshness checks.
7. Add invariant tests for deposits, withdrawals, and pause behavior.
8. Add fuzz/property tests for accounting logic.
9. Request external audit before mainnet.

## Audit ask positioning

VitaYield is a strong candidate for audit credits because RWA yield vaults require credible custody, accounting, and allocation controls before mainnet. The MVP already isolates the core risk surfaces and has a clear path to hardened production architecture.
