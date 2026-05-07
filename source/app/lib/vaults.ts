export type Vault = {
  name: string;
  subtitle: string;
  apy: string;
  tvl: string;
  risk: number;
  assets: string[];
  color: string;
  description: string;
};

export const vaults: Vault[] = [
  {
    name: 'Treasury Prime',
    subtitle: 'Tokenized treasury ladder',
    apy: '7.9%',
    tvl: '$2.4M',
    risk: 18,
    assets: ['65% nTBILL', '20% USDC', '15% Kamino'],
    color: 'emerald',
    description: 'Low-volatility RWA vault focused on treasury-backed yield and stable liquidity buffers.'
  },
  {
    name: 'Credit Alpha',
    subtitle: 'Private credit + stable liquidity',
    apy: '11.8%',
    tvl: '$870K',
    risk: 42,
    assets: ['45% Private Credit', '35% nTBILL', '20% USDC'],
    color: 'cyan',
    description: 'Balanced strategy targeting higher APY through diversified private credit exposure.'
  },
  {
    name: 'AI Dynamic',
    subtitle: 'Rebalanced by strategy engine',
    apy: '14.2%',
    tvl: '$510K',
    risk: 61,
    assets: ['35% Credit', '25% RWAs', '25% Kamino', '15% USDC'],
    color: 'violet',
    description: 'Aggressive strategy that simulates AI-driven rotation based on yield, liquidity, and risk.'
  }
];
