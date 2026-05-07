use anchor_lang::prelude::*;
use anchor_spl::token::{self, Token, TokenAccount, Transfer};

declare_id!("Fg6PaFpoGXkYsidMpWTK6W2BeZ7FEfcYkgvkYqQ9aQKk");

#[program]
pub mod vitayield {
    use super::*;

    pub fn initialize_vault(
        ctx: Context<InitializeVault>,
        name: String,
        target_yield_bps: u64,
        risk_score: u8,
    ) -> Result<()> {
        require!(name.as_bytes().len() <= Vault::MAX_NAME_LEN, VitaYieldError::NameTooLong);
        require!(target_yield_bps <= 5_000, VitaYieldError::InvalidTargetYield);
        require!(risk_score <= 100, VitaYieldError::InvalidRiskScore);

        let vault = &mut ctx.accounts.vault;
        vault.authority = ctx.accounts.authority.key();
        vault.name = name;
        vault.total_assets = 0;
        vault.target_yield_bps = target_yield_bps;
        vault.risk_score = risk_score;
        vault.last_rebalance_ts = Clock::get()?.unix_timestamp;
        vault.paused = false;
        vault.bump = ctx.bumps.vault;

        emit!(VaultInitialized {
            vault: vault.key(),
            authority: vault.authority,
            target_yield_bps,
            risk_score,
        });
        Ok(())
    }

    pub fn deposit(ctx: Context<Deposit>, amount: u64) -> Result<()> {
        require!(amount > 0, VitaYieldError::InvalidAmount);
        require!(!ctx.accounts.vault.paused, VitaYieldError::VaultPaused);

        token::transfer(
            CpiContext::new(
                ctx.accounts.token_program.to_account_info(),
                Transfer {
                    from: ctx.accounts.user_token.to_account_info(),
                    to: ctx.accounts.vault_token.to_account_info(),
                    authority: ctx.accounts.user.to_account_info(),
                },
            ),
            amount,
        )?;

        let vault = &mut ctx.accounts.vault;
        vault.total_assets = vault
            .total_assets
            .checked_add(amount)
            .ok_or(VitaYieldError::MathOverflow)?;

        emit!(Deposited {
            vault: vault.key(),
            user: ctx.accounts.user.key(),
            amount,
            total_assets: vault.total_assets,
        });
        Ok(())
    }

    pub fn withdraw(ctx: Context<Withdraw>, amount: u64) -> Result<()> {
        require!(amount > 0, VitaYieldError::InvalidAmount);
        require!(!ctx.accounts.vault.paused, VitaYieldError::VaultPaused);
        require!(ctx.accounts.vault.total_assets >= amount, VitaYieldError::InsufficientVaultAssets);

        let name_bytes = ctx.accounts.vault.name.as_bytes();
        let seeds: &[&[u8]] = &[
            b"vault",
            name_bytes,
            &[ctx.accounts.vault.bump],
        ];
        let signer = &[seeds];

        token::transfer(
            CpiContext::new_with_signer(
                ctx.accounts.token_program.to_account_info(),
                Transfer {
                    from: ctx.accounts.vault_token.to_account_info(),
                    to: ctx.accounts.user_token.to_account_info(),
                    authority: ctx.accounts.vault.to_account_info(),
                },
                signer,
            ),
            amount,
        )?;

        let vault = &mut ctx.accounts.vault;
        vault.total_assets = vault
            .total_assets
            .checked_sub(amount)
            .ok_or(VitaYieldError::MathOverflow)?;

        emit!(Withdrawn {
            vault: vault.key(),
            user: ctx.accounts.user.key(),
            amount,
            total_assets: vault.total_assets,
        });
        Ok(())
    }

    pub fn record_rebalance(
        ctx: Context<RecordRebalance>,
        allocation_hash: [u8; 32],
        projected_yield_bps: u64,
        risk_score: u8,
    ) -> Result<()> {
        require!(ctx.accounts.authority.key() == ctx.accounts.vault.authority, VitaYieldError::Unauthorized);
        require!(projected_yield_bps <= 5_000, VitaYieldError::InvalidTargetYield);
        require!(risk_score <= 100, VitaYieldError::InvalidRiskScore);

        let vault = &mut ctx.accounts.vault;
        vault.target_yield_bps = projected_yield_bps;
        vault.risk_score = risk_score;
        vault.last_rebalance_ts = Clock::get()?.unix_timestamp;

        emit!(RebalanceRecorded {
            vault: vault.key(),
            allocation_hash,
            projected_yield_bps,
            risk_score,
            timestamp: vault.last_rebalance_ts,
        });
        Ok(())
    }

    pub fn set_pause(ctx: Context<AdminVault>, paused: bool) -> Result<()> {
        require!(ctx.accounts.authority.key() == ctx.accounts.vault.authority, VitaYieldError::Unauthorized);
        ctx.accounts.vault.paused = paused;
        emit!(VaultPauseUpdated { vault: ctx.accounts.vault.key(), paused });
        Ok(())
    }
}

#[account]
pub struct Vault {
    pub authority: Pubkey,
    pub name: String,
    pub total_assets: u64,
    pub target_yield_bps: u64,
    pub risk_score: u8,
    pub last_rebalance_ts: i64,
    pub paused: bool,
    pub bump: u8,
}

impl Vault {
    pub const MAX_NAME_LEN: usize = 40;
    pub const SPACE: usize = 8 + 32 + 4 + Self::MAX_NAME_LEN + 8 + 8 + 1 + 8 + 1 + 1;
}

#[derive(Accounts)]
#[instruction(name: String)]
pub struct InitializeVault<'info> {
    #[account(
        init,
        payer = authority,
        space = Vault::SPACE,
        seeds = [b"vault", name.as_bytes()],
        bump
    )]
    pub vault: Account<'info, Vault>,
    #[account(mut)]
    pub authority: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct Deposit<'info> {
    #[account(mut)]
    pub vault: Account<'info, Vault>,
    #[account(mut)]
    pub user: Signer<'info>,
    #[account(mut)]
    pub user_token: Account<'info, TokenAccount>,
    #[account(mut)]
    pub vault_token: Account<'info, TokenAccount>,
    pub token_program: Program<'info, Token>,
}

#[derive(Accounts)]
pub struct Withdraw<'info> {
    #[account(mut)]
    pub vault: Account<'info, Vault>,
    #[account(mut)]
    pub user: Signer<'info>,
    #[account(mut)]
    pub user_token: Account<'info, TokenAccount>,
    #[account(mut)]
    pub vault_token: Account<'info, TokenAccount>,
    pub token_program: Program<'info, Token>,
}

#[derive(Accounts)]
pub struct RecordRebalance<'info> {
    #[account(mut)]
    pub vault: Account<'info, Vault>,
    pub authority: Signer<'info>,
}

#[derive(Accounts)]
pub struct AdminVault<'info> {
    #[account(mut)]
    pub vault: Account<'info, Vault>,
    pub authority: Signer<'info>,
}

#[event]
pub struct VaultInitialized {
    pub vault: Pubkey,
    pub authority: Pubkey,
    pub target_yield_bps: u64,
    pub risk_score: u8,
}

#[event]
pub struct Deposited {
    pub vault: Pubkey,
    pub user: Pubkey,
    pub amount: u64,
    pub total_assets: u64,
}

#[event]
pub struct Withdrawn {
    pub vault: Pubkey,
    pub user: Pubkey,
    pub amount: u64,
    pub total_assets: u64,
}

#[event]
pub struct RebalanceRecorded {
    pub vault: Pubkey,
    pub allocation_hash: [u8; 32],
    pub projected_yield_bps: u64,
    pub risk_score: u8,
    pub timestamp: i64,
}

#[event]
pub struct VaultPauseUpdated {
    pub vault: Pubkey,
    pub paused: bool,
}

#[error_code]
pub enum VitaYieldError {
    #[msg("Vault name is too long")]
    NameTooLong,
    #[msg("Invalid target yield")]
    InvalidTargetYield,
    #[msg("Invalid risk score")]
    InvalidRiskScore,
    #[msg("Invalid amount")]
    InvalidAmount,
    #[msg("Math overflow")]
    MathOverflow,
    #[msg("Vault is paused")]
    VaultPaused,
    #[msg("Insufficient vault assets")]
    InsufficientVaultAssets,
    #[msg("Unauthorized")]
    Unauthorized,
}
