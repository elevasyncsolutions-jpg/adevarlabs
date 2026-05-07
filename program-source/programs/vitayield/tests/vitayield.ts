import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { PublicKey } from "@solana/web3.js";

describe("vitayield", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);
  const program = anchor.workspace.Vitayield as Program;

  it("derives vault PDA", async () => {
    const name = "Treasury Prime";
    const [vault] = PublicKey.findProgramAddressSync(
      [Buffer.from("vault"), Buffer.from(name)],
      program.programId
    );
    console.log("Vault PDA", vault.toBase58());
  });
});
