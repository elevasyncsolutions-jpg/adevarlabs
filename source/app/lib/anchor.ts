import { Connection, PublicKey, clusterApiUrl } from '@solana/web3.js';

export const PROGRAM_ID = new PublicKey('Fg6PaFpoGXkYsidMpWTK6W2BeZ7FEfcYkgvkYqQ9aQKk');
export const connection = new Connection(clusterApiUrl('devnet'), 'confirmed');

export function deriveVaultPda(name: string) {
  return PublicKey.findProgramAddressSync(
    [Buffer.from('vault'), Buffer.from(name)],
    PROGRAM_ID
  );
}

export const DEMO_MODE_NOTICE =
  'Frontend runs in demo mode until the deployed Anchor IDL is copied into the app. Smart contract source is included in programs/vitayield.';
