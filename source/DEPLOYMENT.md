# Deployment Checklist

## Frontend on Netlify

```bash
cd app
npm install
npm run build
```

Netlify settings:

- Base directory: `app`
- Build command: `npm run build`
- Publish directory: `.next`

For static export, add `output: 'export'` to `next.config.mjs`, then publish `out`.

## Anchor devnet

```bash
cd programs/vitayield
anchor keys list
```

Copy the generated program ID into:

- `programs/vitayield/src/lib.rs`
- `programs/vitayield/Anchor.toml`
- `app/lib/anchor.ts`

Then:

```bash
anchor build
anchor deploy --provider.cluster devnet
```

## Submission assets

- Live demo URL
- GitHub URL
- Devnet program ID
- 2-minute Loom demo
- Pitch deck PDF or Google Slides
