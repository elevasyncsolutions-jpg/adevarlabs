'use client';

import { useState } from 'react';

export default function AIDashboard() {
  const [status, setStatus] = useState('Monitoring RWA yield spreads, liquidity depth, and volatility.');

  function rebalance() {
    setStatus('Rebalance simulation recorded: +240 bps projected APY, risk kept below 45/100.');
  }

  return (
    <section className="rounded-[2rem] border border-emerald-400/20 bg-zinc-950/80 p-6 shadow-glow md:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">AI Strategy Engine</p>
          <h2 className="text-3xl font-black text-white md:text-5xl">Autonomous yield routing without black-box custody.</h2>
        </div>
        <button onClick={rebalance} className="rounded-full bg-emerald-400 px-6 py-3 font-bold text-zinc-950 transition hover:bg-emerald-300">
          Run AI Rebalance
        </button>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-4">
        <Metric label="Projected APY" value="11.8%" />
        <Metric label="Risk Score" value="42/100" />
        <Metric label="Liquidity Buffer" value="20%" />
        <Metric label="Rebalance Window" value="6h" />
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-black/50 p-5">
        <p className="text-sm text-zinc-400">Engine status</p>
        <p className="mt-2 text-lg font-semibold text-white">{status}</p>
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <p className="text-sm text-zinc-400">{label}</p>
      <p className="mt-2 text-3xl font-black text-white">{value}</p>
    </div>
  );
}
