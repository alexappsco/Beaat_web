// Replace these functions with real API calls when the backend is ready.

export type WalletTone = 'debit' | 'credit' | 'points';
export type WalletIcon = 'tag' | 'wallet' | 'percent' | 'gift';

export type WalletTransaction = {
  id: string;
  titleKey: 'txSuperUpgrade' | 'txTopUp' | 'txPromo' | 'txRedeem';
  hintKey:
    | 'txSuperUpgradeHint'
    | 'txTopUpHint'
    | 'txPromoHint'
    | 'txRedeemHint'
    | 'txTopUpNow'
    | 'txTopUpApple';
  amount: string;
  tone: WalletTone;
  icon: WalletIcon;
};

export type AccountWallet = {
  balance: number;
  points: number;
  transactions: WalletTransaction[];
};

export const ACCOUNT_WALLET_KEY = 'beaat.account.wallet';
export const WALLET_PROMO_CODE = 'BEAAT';
export const WALLET_PROMO_DISCOUNT = 1;

export const DEFAULT_WALLET: AccountWallet = {
  balance: 48500,
  points: 2450,
  transactions: [
    {
      id: '1',
      titleKey: 'txSuperUpgrade',
      hintKey: 'txSuperUpgradeHint',
      amount: '15.000-',
      tone: 'debit',
      icon: 'tag',
    },
    {
      id: '2',
      titleKey: 'txTopUp',
      hintKey: 'txTopUpHint',
      amount: '20.000+',
      tone: 'credit',
      icon: 'wallet',
    },
    {
      id: '3',
      titleKey: 'txPromo',
      hintKey: 'txPromoHint',
      amount: '1.000-',
      tone: 'debit',
      icon: 'percent',
    },
    {
      id: '4',
      titleKey: 'txRedeem',
      hintKey: 'txRedeemHint',
      amount: '500',
      tone: 'points',
      icon: 'gift',
    },
  ],
};

export function getWallet(): AccountWallet {
  if (typeof window === 'undefined') return DEFAULT_WALLET;

  try {
    const raw = window.localStorage.getItem(ACCOUNT_WALLET_KEY);
    if (!raw) return DEFAULT_WALLET;
    const parsed = JSON.parse(raw) as AccountWallet;
    if (!parsed || typeof parsed.balance !== 'number' || !Array.isArray(parsed.transactions)) {
      return DEFAULT_WALLET;
    }
    return {
      balance: parsed.balance,
      points: typeof parsed.points === 'number' ? parsed.points : DEFAULT_WALLET.points,
      transactions: parsed.transactions,
    };
  } catch {
    return DEFAULT_WALLET;
  }
}

export function saveWallet(wallet: AccountWallet) {
  window.localStorage.setItem(ACCOUNT_WALLET_KEY, JSON.stringify(wallet));
}

export function applyWalletPromo(code: string) {
  if (code.trim().toUpperCase() === WALLET_PROMO_CODE) {
    return { valid: true, discount: WALLET_PROMO_DISCOUNT };
  }
  return { valid: false, discount: 0 };
}

export function topUpWallet(amount: number, method: 'card' | 'apple') {
  const wallet = getWallet();
  const nextWallet: AccountWallet = {
    ...wallet,
    balance: wallet.balance + amount,
    transactions: [
      {
        id: `topup-${Date.now()}`,
        titleKey: 'txTopUp',
        hintKey: method === 'apple' ? 'txTopUpApple' : 'txTopUpNow',
        amount: `${amount.toFixed(3)}+`,
        tone: 'credit',
        icon: 'wallet',
      },
      ...wallet.transactions,
    ],
  };

  saveWallet(nextWallet);
  return nextWallet;
}
