import AIDashboard from '@/components/AIDashboard';
import WalletConnect from '@/components/WalletConnect';
import VaultsPage from './vaults/page';
import { DEMO_MODE_NOTICE } from '@/lib/anchor';

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,#064e3b_0%,#050505_42%)] text-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-emerald-400 shadow-glow" />
            <div>
              <p className="text-xl font-black">VitaYield</p>
              <p className="text-xs text-zinc-400">AI RWA Vaults on Solana</p>
            </div>
          </div>
          <WalletConnect />
        </nav>

        <section className="mx-auto max-w-7xl px-5 pb-10 pt-10 md:pt-20">
          <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-sm font-semibold text-emerald-200">
                Demo-ready MVP • Devnet Anchor program included
              </p>
              <h1 className="text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">
                Real-world yield, routed by AI, settled on Solana.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
                VitaYield turns complex RWA yield allocation into a simple vault experience: tokenized treasury exposure, private credit simulations, liquidity buffers, and transparent rebalance records.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#vaults" className="rounded-full bg-emerald-400 px-7 py-4 text-center font-black text-zinc-950 hover:bg-emerald-300">Explore vaults</a>
                <a href="/vaults" className="rounded-full border border-white/15 px-7 py-4 text-center font-black text-white hover:border-emerald-300/50">Open marketplace</a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-glow backdrop-blur">
              <div className="rounded-[1.5rem] bg-black/60 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">Protocol Snapshot</p>
                <div className="mt-6 space-y-5">
                  <Row label="Total simulated TVL" value="$3.78M" />
                  <Row label="Best projected vault" value="14.2%" />
                  <Row label="AI allocation confidence" value="91%" />
                  <Row label="Settlement network" value="Solana Devnet" />
                </div>
              </div>
              <p className="mt-4 text-sm text-zinc-400">{DEMO_MODE_NOTICE}</p>
            </div>
          </div>

          <div className="mt-12">
            <AIDashboard />
          </div>
          <VaultsPage />
        </section>
      </main>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-white/10 pb-4 last:border-none last:pb-0">
      <span className="text-zinc-400">{label}</span>
      <span className="font-black text-white">{value}</span>
    </div>
  );
}
