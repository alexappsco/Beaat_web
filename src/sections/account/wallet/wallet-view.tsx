'use client';

import { useEffect, useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import PercentIcon from '@mui/icons-material/Percent';
import CardGiftcardOutlinedIcon from '@mui/icons-material/CardGiftcardOutlined';
import { useTranslations } from 'next-intl';

import { colors } from 'src/theme/tokens';

import AccountPageHeader from '../shared/account-page-header';
import {
  DEFAULT_WALLET,
  applyWalletPromo,
  getWallet,
  topUpWallet,
  type WalletIcon,
  type WalletTransaction,
} from './wallet-api';

type AmountKey = '5' | '10' | '20' | '50' | 'other';
type PayMethod = 'card' | 'apple';

const AMOUNTS: { key: AmountKey; label: 'amount5' | 'amount10' | 'amount20' | 'amount50' | 'amountOther' }[] = [
  { key: '5', label: 'amount5' },
  { key: '10', label: 'amount10' },
  { key: '20', label: 'amount20' },
  { key: '50', label: 'amount50' },
  { key: 'other', label: 'amountOther' },
];

const ICONS: Record<WalletIcon, typeof LocalOfferOutlinedIcon> = {
  tag: LocalOfferOutlinedIcon,
  wallet: AccountBalanceWalletOutlinedIcon,
  percent: PercentIcon,
  gift: CardGiftcardOutlinedIcon,
};

function formatPayAmount(value: number) {
  return value.toFixed(3);
}

function formatBalance(value: number) {
  return value.toLocaleString('en-US');
}

export default function WalletView() {
  const t = useTranslations('Account');
  const [balance, setBalance] = useState(DEFAULT_WALLET.balance);
  const [points, setPoints] = useState(DEFAULT_WALLET.points);
  const [transactions, setTransactions] = useState<WalletTransaction[]>(DEFAULT_WALLET.transactions);
  const [amountKey, setAmountKey] = useState<AmountKey>('20');
  const [customAmount, setCustomAmount] = useState('');
  const [method, setMethod] = useState<PayMethod>('card');
  const [code, setCode] = useState('');
  const [codeMessage, setCodeMessage] = useState('');
  const [discount, setDiscount] = useState(0);
  const [statementReady, setStatementReady] = useState(false);

  useEffect(() => {
    const wallet = getWallet();
    setBalance(wallet.balance);
    setPoints(wallet.points);
    setTransactions(wallet.transactions);
  }, []);

  const selectedAmount = useMemo(() => {
    if (amountKey === 'other') {
      const parsed = Number(customAmount);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    }
    return Number(amountKey);
  }, [amountKey, customAmount]);

  const payable = Math.max(0, selectedAmount - discount);

  const applyCode = () => {
    const result = applyWalletPromo(code);
    setDiscount(result.discount);
    setCodeMessage(result.valid ? t('codeApplied') : t('codeInvalid'));
  };

  const pay = () => {
    if (payable <= 0) return;

    const nextWallet = topUpWallet(payable, method);
    setBalance(nextWallet.balance);
    setTransactions(nextWallet.transactions);
  };

  const downloadStatement = () => {
    const lines = [
      t('wallet'),
      t('priceKd', { price: formatBalance(balance) }),
      t('pointsValue', { points: formatBalance(points) }),
      '',
      ...transactions.map((item) => {
        const amount =
          item.tone === 'points' ? t('pointsValue', { points: item.amount }) : t('priceKd', { price: item.amount });
        return `${t(item.titleKey)} — ${t(item.hintKey)} — ${amount}`;
      }),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'wallet-statement.txt';
    link.click();
    URL.revokeObjectURL(url);
    setStatementReady(true);
  };

  return (
    <Stack spacing={2.5}>
      <AccountPageHeader title={t('wallet')} hint={t('walletHint')} />

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          px: { xs: 2.5, md: 3.5 },
          py: { xs: 2.5, md: 3 },
          borderRadius: '20px',
          bgcolor: colors.primary,
          color: colors.white,
        }}
      >
        <Box>
          <Typography sx={{ fontSize: 14, opacity: 0.9 }}>{t('walletBalance')}</Typography>
          <Typography sx={{ fontSize: { xs: 28, md: 36 }, fontWeight: 700, mt: 0.5 }}>
            {t('priceKd', { price: formatBalance(balance) })}
          </Typography>
        </Box>

        <Box
          sx={{
            bgcolor: colors.white,
            color: colors.primary,
            borderRadius: '14px',
            px: 2,
            py: 1.25,
            minWidth: 128,
            textAlign: 'center',
          }}
        >
          <Typography sx={{ fontSize: 12, color: colors.muted }}>{t('rewardPoints')}</Typography>
          <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
            {t('pointsValue', { points: formatBalance(points) })}
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          bgcolor: colors.white,
          borderRadius: '16px',
          border: `1px solid ${colors.line}`,
          p: 2.5,
        }}
      >
        <Typography sx={{ fontWeight: 700, fontSize: 18, color: colors.ink, mb: 2 }}>{t('buyCredit')}</Typography>

        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
          {AMOUNTS.map((item) => {
            const active = amountKey === item.key;
            return (
              <Box
                key={item.key}
                component="button"
                type="button"
                onClick={() => setAmountKey(item.key)}
                sx={{
                  border: `1px solid ${active ? colors.primary : colors.line}`,
                  bgcolor: active ? colors.tint : colors.background,
                  color: active ? colors.primary : colors.muted,
                  borderRadius: 99,
                  px: 1.75,
                  py: 0.85,
                  font: 'inherit',
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {t(item.label)}
              </Box>
            );
          })}
        </Stack>

        {amountKey === 'other' && (
          <Box sx={{ mb: 2 }}>
            <input
              className="account-input"
              value={customAmount}
              onChange={(event) => setCustomAmount(event.target.value)}
              placeholder={t('customAmount')}
              inputMode="decimal"
            />
          </Box>
        )}

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 1.5, mb: 2 }}>
          <PayMethodCard
            selected={method === 'card'}
            title={t('bankCard')}
            hint={t('bankCardHint')}
            onClick={() => setMethod('card')}
          />
          <PayMethodCard
            selected={method === 'apple'}
            title={t('applePay')}
            hint={t('applePayHint')}
            onClick={() => setMethod('apple')}
          />
        </Box>

        <Typography sx={{ fontSize: 13, fontWeight: 600, color: colors.ink, mb: 0.75 }}>{t('discountCode')}</Typography>
        <Stack direction="row" spacing={1} sx={{ mb: codeMessage ? 1 : 2 }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <input
              className="account-input"
              value={code}
              onChange={(event) => {
                setCode(event.target.value);
                setCodeMessage('');
              }}
              placeholder={t('discountPlaceholder')}
            />
          </Box>
          <Button
            variant="outlined"
            onClick={applyCode}
            sx={{ borderRadius: '12px', minWidth: 88, height: 48, whiteSpace: 'nowrap' }}
          >
            {t('applyCode')}
          </Button>
        </Stack>
        {codeMessage && (
          <Typography sx={{ mb: 1.5, fontSize: 13, color: discount ? colors.success : colors.danger }}>
            {codeMessage}
          </Typography>
        )}

        <Button
          fullWidth
          variant="contained"
          onClick={pay}
          disabled={payable <= 0}
          sx={{ borderRadius: '12px', py: 1.25, fontWeight: 700 }}
        >
          {t('payAmount', { amount: formatPayAmount(payable) })}
        </Button>
      </Box>

      <Box
        sx={{
          bgcolor: colors.white,
          borderRadius: '16px',
          border: `1px solid ${colors.line}`,
          p: 2.5,
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Typography sx={{ fontWeight: 700, fontSize: 18, color: colors.ink }}>{t('transactions')}</Typography>
          <Box
            component="button"
            type="button"
            onClick={downloadStatement}
            sx={{
              border: 0,
              bgcolor: 'transparent',
              color: colors.primary,
              font: 'inherit',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {t('downloadStatement')}
          </Box>
        </Stack>

        {statementReady && (
          <Typography sx={{ mb: 1.5, fontSize: 13, color: colors.success }}>{t('statementReady')}</Typography>
        )}

        <Stack spacing={2.25}>
          {transactions.map((item) => {
            const Icon = ICONS[item.icon];
            const amountColor =
              item.tone === 'credit' ? colors.success : item.tone === 'points' ? colors.primary : colors.danger;
            const amountLabel =
              item.tone === 'points' ? t('pointsValue', { points: item.amount }) : t('priceKd', { price: item.amount });

            return (
              <Stack key={item.id} direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
                <Stack direction="row" spacing={1.25} alignItems="center" sx={{ minWidth: 0 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '12px',
                      bgcolor: colors.tint,
                      color: colors.primary,
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon sx={{ fontSize: 20 }} />
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ fontWeight: 700, color: colors.ink, fontSize: 14 }}>{t(item.titleKey)}</Typography>
                    <Typography sx={{ fontSize: 12, color: colors.muted }}>{t(item.hintKey)}</Typography>
                  </Box>
                </Stack>
                <Typography sx={{ fontWeight: 700, color: amountColor, whiteSpace: 'nowrap' }}>{amountLabel}</Typography>
              </Stack>
            );
          })}
        </Stack>
      </Box>
    </Stack>
  );
}

function PayMethodCard({
  selected,
  title,
  hint,
  onClick,
}: {
  selected: boolean;
  title: string;
  hint: string;
  onClick: () => void;
}) {
  return (
    <Box
      component="button"
      type="button"
      onClick={onClick}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.25,
        p: 1.5,
        borderRadius: '14px',
        border: `1.5px solid ${selected ? colors.primary : colors.line}`,
        bgcolor: selected ? colors.tint : colors.white,
        cursor: 'pointer',
        font: 'inherit',
        textAlign: 'start',
      }}
    >
      <Box
        sx={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          bgcolor: colors.white,
          color: colors.primary,
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0,
        }}
      >
        <PersonOutlineIcon sx={{ fontSize: 20 }} />
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography sx={{ fontWeight: 700, color: colors.ink, fontSize: 14 }}>{title}</Typography>
        <Typography sx={{ fontSize: 12, color: colors.muted }}>{hint}</Typography>
      </Box>
      <Box
        sx={{
          width: 18,
          height: 18,
          borderRadius: '50%',
          border: `2px solid ${selected ? colors.primary : colors.line}`,
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0,
        }}
      >
        {selected && <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: colors.primary }} />}
      </Box>
    </Box>
  );
}
