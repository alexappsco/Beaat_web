'use client';

import React, { useState } from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';

const LEVELS = [
  { name: 'برونزي', range: '0 – 1,000', active: false },
  { name: 'فضي', range: '1,000 – 3,000', active: true },
  { name: 'ذهبي', range: '3,000+', active: false },
];

const EARN_WAYS = [
  { title: 'نشر إعلان', points: '+50 نقطة', icon: 'solar:megaphone-linear' },
  { title: 'مشاركة إعلان', points: '+15 نقطة', icon: 'solar:share-linear' },
  { title: 'دخول يومي', points: '+10 نقطة', icon: 'solar:calendar-linear' },
  { title: 'تقييم مستخدم', points: '+25 نقطة', icon: 'solar:star-linear' },
  { title: 'إكمال الملف', points: '+100 نقطة', icon: 'solar:user-linear' },
];

export default function RewardsView() {
  const [points, setPoints] = useState(2450);
  const [redeemed, setRedeemed] = useState(false);
  const [copied, setCopied] = useState(false);

  const referralCode = 'BEAAT-4821';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(referralCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in non-HTTPS contexts
    }
  };

  const handleRedeem = () => {
    if (points >= 500 && !redeemed) {
      setPoints((prev) => prev - 500);
      setRedeemed(true);
    }
  };

  return (
    <Stack spacing={3}>
          {/* Page Header */}
          <Box>
            <Typography sx={{ fontSize: { xs: '26px', sm: '32px' }, fontWeight: 700, color: '#1e293b' }}>
              المكافآت والإحالات
            </Typography>
            <Typography sx={{ mt: 0.5, fontSize: '15px', color: '#64748b' }}>
              اكسب نقاطاً من نشاطك واستبدلها بمزايا حقيقية
            </Typography>
          </Box>

          {/* Points & Level Card */}
          <Box
            sx={{
              borderRadius: '24px',
              border: '1px solid #e8eef5',
              bgcolor: '#ffffff',
              p: { xs: 3, sm: 4 },
            }}
          >
            <Stack spacing={2.5}>
              <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
                <Box>
                  <Typography sx={{ fontSize: '14px', color: '#64748b' }}>
                    نقاطك الحالية
                  </Typography>
                  <Typography sx={{ mt: 0.5, fontSize: { xs: '30px', sm: '36px' }, fontWeight: 700, color: '#2563eb' }}>
                    {points.toLocaleString()} نقطة
                  </Typography>
                </Box>
                <Box
                  sx={{
                    borderRadius: '999px',
                    bgcolor: '#f1f5f9',
                    px: 2,
                    py: 0.75,
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#475569',
                  }}
                >
                  المستوى الفضي
                </Box>
              </Stack>

              {/* Progress */}
              <Stack spacing={1}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Typography sx={{ fontSize: '13px', fontWeight: 600, color: '#1e293b' }}>
                    75% للمستوى الذهبي
                  </Typography>
                  <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
                    550 نقطة
                  </Typography>
                </Stack>
                <Box
                  sx={{
                    height: 10,
                    width: '100%',
                    overflow: 'hidden',
                    borderRadius: '999px',
                    bgcolor: '#e2e8f0',
                  }}
                >
                  <Box sx={{ height: '100%', width: '75%', borderRadius: '999px', bgcolor: '#2563eb' }} />
                </Box>
              </Stack>

              {/* Levels */}
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
                  gap: 2,
                }}
              >
                {LEVELS.map((lvl) => (
                  <Box
                    key={lvl.name}
                    sx={{
                      borderRadius: '16px',
                      px: 2.5,
                      py: 2,
                      bgcolor: lvl.active ? '#eff6ff' : '#f8fafc',
                      border: lvl.active ? '1.5px solid #2563eb' : '1px solid #e8eef5',
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: '15px',
                        fontWeight: 700,
                        color: lvl.active ? '#2563eb' : '#1e293b',
                      }}
                    >
                      {lvl.name}
                    </Typography>
                    <Typography sx={{ mt: 0.25, fontSize: '13px', color: '#64748b' }}>
                      {lvl.range}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Stack>
          </Box>

          {/* Earn Points */}
          <Box
            sx={{
              borderRadius: '24px',
              border: '1px solid #e8eef5',
              bgcolor: '#ffffff',
              p: { xs: 3, sm: 4 },
            }}
          >
            <Typography sx={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', mb: 2.5 }}>
              اكسب نقاط
            </Typography>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(5, 1fr)' },
                gap: 2,
              }}
            >
              {EARN_WAYS.map((way) => (
                <Stack
                  key={way.title}
                  spacing={1.25}
                  alignItems="center"
                  justifyContent="center"
                  sx={{
                    borderRadius: '18px',
                    border: '1px solid #f1f5f9',
                    bgcolor: '#f8fafc',
                    p: 2.5,
                    textAlign: 'center',
                  }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '12px',
                      bgcolor: '#eff6ff',
                      color: '#2563eb',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon icon={way.icon} width={22} height={22} />
                  </Box>
                  <Typography sx={{ fontSize: '14px', fontWeight: 700, color: '#1e293b' }}>
                    {way.title}
                  </Typography>
                  <Typography sx={{ fontSize: '13px', fontWeight: 600, color: '#10b981' }}>
                    {way.points}
                  </Typography>
                </Stack>
              ))}
            </Box>
          </Box>

          {/* Redeem Points */}
          <Box
            sx={{
              borderRadius: '24px',
              border: '1px solid #e8eef5',
              bgcolor: '#ffffff',
              p: { xs: 3, sm: 4 },
            }}
          >
            <Typography sx={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', mb: 2.5 }}>
              استبدل نقاطك
            </Typography>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              alignItems={{ xs: 'flex-start', sm: 'center' }}
              justifyContent="space-between"
              spacing={2}
              sx={{
                borderRadius: '18px',
                border: '1px solid #f1f5f9',
                bgcolor: '#f8fafc',
                p: 2.5,
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '14px',
                    bgcolor: '#eff6ff',
                    color: '#2563eb',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon icon="solar:crown-linear" width={24} height={24} />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '16px', fontWeight: 700, color: '#1e293b' }}>
                    إعلان سوبر
                  </Typography>
                  <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
                    500 نقطة · ظهور مميز لمدة 30 يوماً
                  </Typography>
                </Box>
              </Stack>

              <Button
                variant="contained"
                onClick={handleRedeem}
                disabled={redeemed || points < 500}
                sx={{
                  height: 42,
                  borderRadius: '12px',
                  bgcolor: '#2563eb',
                  px: 3,
                  fontSize: '14px',
                  fontWeight: 600,
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#1d4ed8' },
                }}
              >
                {redeemed ? 'تم الاستبدال' : 'استبدال'}
              </Button>
            </Stack>
          </Box>

          {/* Referral Banner */}
          <Box
            sx={{
              borderRadius: '24px',
              bgcolor: '#0f172a',
              px: { xs: 3, sm: 4 },
              py: 3.5,
              color: '#ffffff',
            }}
          >
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              alignItems={{ xs: 'flex-start', sm: 'center' }}
              justifyContent="space-between"
              spacing={3}
            >
              <Box>
                <Typography sx={{ fontSize: '20px', fontWeight: 700 }}>
                  ادعُ صديقاً واكسبا معاً
                </Typography>
                <Typography sx={{ mt: 0.5, fontSize: '14px', color: '#94a3b8' }}>
                  شارك كود الدعوة الخاص بك، وعند تسجيل صديقك تحصلان على نقاط.
                </Typography>
              </Box>

              <Box
                component="button"
                type="button"
                onClick={handleCopy}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  borderRadius: '14px',
                  border: '1px solid #334155',
                  bgcolor: '#1e293b',
                  px: 2.5,
                  py: 1.5,
                  color: '#ffffff',
                  cursor: 'pointer',
                  fontSize: '15px',
                  fontWeight: 700,
                  '&:hover': { bgcolor: '#334155' },
                }}
              >
                <span>{copied ? 'تم النسخ!' : referralCode}</span>
                <Icon icon={copied ? 'solar:check-circle-bold' : 'solar:copy-linear'} width={18} height={18} />
              </Box>
            </Stack>
          </Box>
        </Stack>
  );
}
