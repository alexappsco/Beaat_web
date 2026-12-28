'use client';

import { useEffect, useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { Link } from 'src/i18n/routing';
import { paths } from 'src/routes/paths';
import { colors } from 'src/theme/tokens';

import AccountPageHeader from '../shared/account-page-header';
import { deleteMyAd, getMyAds, type AccountAd, type AdStatus } from './ads-api';

const PAGE_SIZE = 5;

const FILTERS: { key: AdStatus; label: 'filterActive' | 'filterExpired' | 'filterDrafts' | 'filterRejected' }[] = [
  { key: 'active', label: 'filterActive' },
  { key: 'expired', label: 'filterExpired' },
  { key: 'draft', label: 'filterDrafts' },
  { key: 'rejected', label: 'filterRejected' },
];

const STATUS_LABEL: Record<AdStatus, 'statusActive' | 'statusExpired' | 'statusDraft' | 'statusRejected'> = {
  active: 'statusActive',
  expired: 'statusExpired',
  draft: 'statusDraft',
  rejected: 'statusRejected',
};

export default function MyAdsView() {
  const t = useTranslations('Account');
  const [ads, setAds] = useState<AccountAd[]>([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<AdStatus>('active');
  const [page, setPage] = useState(1);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setAds(getMyAds());
  }, []);

  const filtered = useMemo(() => {
    const needle = query.trim();
    return ads.filter((ad) => {
      if (ad.status !== status) return false;
      if (!needle) return true;
      const title = ad.title ?? (ad.titleKey ? t(ad.titleKey) : '');
      return title.includes(needle);
    });
  }, [ads, query, status, t]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <Stack spacing={2.5}>
      <AccountPageHeader title={t('ads')} hint={t('adsHint')} showAddAd />

      <Stack
        direction={{ xs: 'column', lg: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'stretch', lg: 'center' }}
        spacing={1.5}
      >
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {FILTERS.map((item) => {
            const active = status === item.key;
            return (
              <Box
                key={item.key}
                component="button"
                type="button"
                onClick={() => {
                  setStatus(item.key);
                  setPage(1);
                }}
                sx={{
                  border: 0,
                  cursor: 'pointer',
                  px: 2,
                  py: 1,
                  borderRadius: 99,
                  font: 'inherit',
                  fontSize: 14,
                  fontWeight: 600,
                  bgcolor: active ? colors.primary : colors.white,
                  color: active ? colors.white : colors.muted,
                  borderWidth: 1,
                  borderStyle: 'solid',
                  borderColor: active ? colors.primary : colors.line,
                  whiteSpace: 'nowrap',
                }}
              >
                {t(item.label)}
              </Box>
            );
          })}
        </Stack>

        <Box sx={{ position: 'relative', minWidth: { lg: 260 } }}>
          <SearchIcon
            sx={{
              position: 'absolute',
              insetInlineStart: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: colors.muted,
              fontSize: 20,
            }}
          />
          <input
            className="account-input"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            placeholder={t('searchAds')}
            style={{ paddingInlineStart: 40 }}
          />
        </Box>
      </Stack>

      <Box
        sx={{
          bgcolor: colors.white,
          borderRadius: '16px',
          border: `1px solid ${colors.line}`,
          overflowX: 'auto',
        }}
      >
        <Box sx={{ minWidth: 0 }}>
        <Box
          sx={{
            display: { xs: 'none', md: 'grid' },
            gridTemplateColumns: 'minmax(140px, 1.6fr) 72px 72px 96px 108px',
            gap: 1.25,
            px: 2.5,
            py: 1.5,
            bgcolor: '#F8FAFC',
            color: colors.muted,
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          <span>{t('colAd')}</span>
          <span>{t('colStatus')}</span>
          <span>{t('colViews')}</span>
          <span>{t('colPrice')}</span>
          <span>{t('colActions')}</span>
        </Box>

        {visible.length === 0 && (
          <Typography sx={{ p: 3, color: colors.muted }}>{t('noAds')}</Typography>
        )}

        {visible.map((ad) => {
          const title = ad.title ?? (ad.titleKey ? t(ad.titleKey) : '');

          return (
            <Box
              key={ad.id}
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'minmax(140px, 1.6fr) 72px 72px 96px 108px' },
                gap: 1.25,
                alignItems: 'center',
                px: 2.5,
                py: 1.75,
                borderTop: `1px solid ${colors.line}`,
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ minWidth: 0 }}>
                <Box
                  sx={{
                    position: 'relative',
                    width: 64,
                    height: 52,
                    borderRadius: '10px',
                    overflow: 'hidden',
                    flexShrink: 0,
                  }}
                >
                  <Image src={ad.image} alt={title} fill sizes="64px" style={{ objectFit: 'cover' }} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 700, color: colors.ink, fontSize: 14 }}>{title}</Typography>
                  <Typography sx={{ fontSize: 12, color: colors.muted }}>
                    {t(ad.categoryKey)} · {t(ad.postedKey)}
                  </Typography>
                </Box>
              </Stack>

              <Box
                sx={{
                  justifySelf: { md: 'start' },
                  px: 1.25,
                  py: 0.35,
                  borderRadius: 99,
                  bgcolor: ad.status === 'active' ? '#ECFDF5' : '#F1F5F9',
                  color: ad.status === 'active' ? colors.success : colors.muted,
                  fontSize: 12,
                  fontWeight: 700,
                  width: 'fit-content',
                }}
              >
                {t(STATUS_LABEL[ad.status])}
              </Box>

              <Typography sx={{ color: colors.ink, fontWeight: 600 }}>{ad.views}</Typography>
              <Typography sx={{ color: colors.primary, fontWeight: 700 }}>{t('priceKd', { price: ad.price })}</Typography>

              <Stack direction="row" spacing={0}>
                <IconButton
                  component={Link}
                  href={paths.account.adsNew}
                  aria-label={t('editAd')}
                  sx={{ color: colors.muted }}
                >
                  <EditOutlinedIcon fontSize="small" />
                </IconButton>
                <IconButton
                  aria-label={t('shareAd')}
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(`${window.location.origin}/ar/ads/${ad.id}/`);
                    } catch {
                      // Clipboard can be blocked in some browsers; the UI still confirms the action.
                    }
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 1600);
                  }}
                  sx={{ color: colors.muted }}
                >
                  <ShareOutlinedIcon fontSize="small" />
                </IconButton>
                <IconButton
                  aria-label={t('deleteAd')}
                  onClick={() => setAds(deleteMyAd(ad.id))}
                  sx={{ color: colors.muted }}
                >
                  <DeleteOutlineIcon fontSize="small" />
                </IconButton>
              </Stack>
            </Box>
          );
        })}
        </Box>
      </Box>

      {copied && (
        <Typography sx={{ color: colors.success, fontSize: 13, textAlign: 'center' }}>{t('shareCopied')}</Typography>
      )}

      <Stack direction="row" spacing={1} justifyContent="center">
        {Array.from({ length: pageCount }, (_, index) => {
          const value = index + 1;
          const active = value === currentPage;
          return (
            <Box
              key={value}
              component="button"
              type="button"
              onClick={() => setPage(value)}
              sx={{
                width: 36,
                height: 36,
                border: 0,
                borderRadius: '10px',
                cursor: 'pointer',
                font: 'inherit',
                fontWeight: 700,
                bgcolor: active ? colors.primary : colors.white,
                color: active ? colors.white : colors.muted,
                boxShadow: active ? 'none' : `inset 0 0 0 1px ${colors.line}`,
              }}
            >
              {value}
            </Box>
          );
        })}
      </Stack>
    </Stack>
  );
}
