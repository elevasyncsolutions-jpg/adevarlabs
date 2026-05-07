'use client';

import { useMemo, useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import type { Vault } from '@/lib/vaults';
import { deriveVaultPda } from '@/lib/anchor';

export default function VaultCard({ vault }: { vault: Vault }) {
  const { connected } = useWallet();
  const [amount, setAmount] = useState('100');
  const [message, setMessage] = useState('');
  const [pda] = useMemo(() => deriveVaultPda(vault.name), [vault.name]);

  function deposit() {
    if (!connected) {
      setMessage('Connect a devnet wallet first.');
      return;
    }
    setMessage(`Demo deposit prepared for ${amount} USDC. On-chain instruction hook is ready in lib/anchor.ts.`);
  }

  return (
    <article className="rounded-[1.75rem] border border-white/10 bg-zinc-950 p-6 transition hover:-translate-y-1 hover:border-emerald-300/40">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl font-black text-white">{vault.name}</h3>
          <p className="mt-1 text-zinc-400">{vault.subtitle}</p>
        </div>
        <div className="rounded-full bg-emerald-400/10 px-4 py-2 text-sm font-bold text-emerald-300">{vault.apy} APY</div>
      </div>

      <p className="mt-5 text-sm leading-6 text-zinc-300">{vault.description}</p>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <SmallStat label="TVL" value={vault.tvl} />
        <SmallStat label="Risk" value={`${vault.risk}/100`} />
      </div>

      <div className="mt-5">
        <p className="text-sm font-semibold text-zinc-400">Allocation</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {vault.assets.map((asset) => (
            <span key={asset} className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300">{asset}</span>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-black/40 p-4">
        <label className="text-sm text-zinc-400">Deposit amount</label>
        <div className="mt-2 flex gap-2">
          <input value={amount} onChange={(e) => setAmount(e.target.value)} className="min-w-0 flex-1 rounded-xl border border-white/10 bg-zinc-900 px-4 py-3 text-white outline-none focus:border-emerald-300" />
          <button onClick={deposit} className="rounded-xl bg-white px-5 py-3 font-bold text-zinc-950 hover:bg-emerald-200">Deposit</button>
        </div>
        <p className="mt-3 break-all text-xs text-zinc-500">PDA: {pda.toBase58()}</p>
        {message && <p className="mt-3 text-sm text-emerald-300">{message}</p>}
      </div>
    </article>
  );
}

function SmallStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{label}</p>
      <p className="mt-1 text-xl font-black text-white">{value}</p>
    </div>
  );
}
