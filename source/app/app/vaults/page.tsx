import VaultCard from '@/components/VaultCard';
import { vaults } from '@/lib/vaults';

export default function VaultsPage() {
  return (
    <section id="vaults" className="mt-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">Vault Marketplace</p>
          <h2 className="mt-2 text-3xl font-black text-white">RWA strategies built for Solana speed.</h2>
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {vaults.map((vault) => <VaultCard key={vault.name} vault={vault} />)}
      </div>
    </section>
  );
}
