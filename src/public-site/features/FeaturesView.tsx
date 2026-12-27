'use client';

import React from 'react';
import Link from 'next/link';
import { Box, Button, Container, Slider, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import PublicFooter from '../components/PublicFooter';
import FeaturesHeroSection from './FeaturesHeroSection';
import FeatureShowcaseRow, { FeatureShowcaseItem } from './FeatureShowcaseRow';

function SearchFilterVisual() {
  return (
    <Box
      sx={{
        width: 260,
        borderRadius: '32px',
        border: '6px solid #0f172a',
        bgcolor: '#ffffff',
        p: 2,
        boxShadow: '0px 24px 48px rgba(15, 23, 41, 0.16)',
      }}
    >
      <Stack spacing={1.5}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography sx={{ fontSize: '13px', fontWeight: 700, color: '#1e293b' }}>
            البحث المتقدم
          </Typography>
          <Typography sx={{ fontSize: '11px', fontWeight: 600, color: '#ef4444' }}>
            مسح الكل
          </Typography>
        </Stack>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            borderRadius: '10px',
            bgcolor: '#f1f5f9',
            px: 1.5,
            py: 1,
            fontSize: '11px',
            color: '#64748b',
          }}
        >
          <Icon icon="solar:magnifer-linear" width={14} height={14} />
          <span>ما الذي تبحث عنه؟</span>
        </Box>

        <Box sx={{ borderRadius: '12px', bgcolor: '#eff6ff', p: 1.25 }}>
          <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#1e293b' }}>
            البحث عبر الخريطة
          </Typography>
          <Typography sx={{ fontSize: '10px', color: '#64748b' }}>
            تصفح الإعلانات في منطقتك الجغرافية
          </Typography>
        </Box>

        <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#1e293b' }}>
          الفئة والنوع
        </Typography>

        <Box sx={{ borderRadius: '10px', border: '1px solid #e2e8f0', px: 1.25, py: 0.75 }}>
          <Typography sx={{ fontSize: '10px', color: '#64748b' }}>الفئة الرئيسية</Typography>
          <Typography sx={{ fontSize: '12px', fontWeight: 600, color: '#1e293b' }}>
            سيارات
          </Typography>
        </Box>

        <Box sx={{ borderRadius: '10px', border: '1px solid #e2e8f0', px: 1.25, py: 0.75 }}>
          <Typography sx={{ fontSize: '10px', color: '#64748b' }}>الفئة الفرعية</Typography>
          <Typography sx={{ fontSize: '12px', fontWeight: 600, color: '#1e293b' }}>
            سيارات الدفع الرباعي
          </Typography>
        </Box>

        <Box>
          <Stack direction="row" justifyContent="space-between" sx={{ fontSize: '10px', mb: 0.5 }}>
            <Typography sx={{ fontSize: '10px', fontWeight: 600, color: '#1e293b' }}>
              نطاق السعر (د.ك)
            </Typography>
            <Typography sx={{ fontSize: '10px', fontWeight: 600, color: '#2563eb' }}>
              1,000 - 50,000
            </Typography>
          </Stack>
          <Slider size="small" defaultValue={55} sx={{ color: '#2563eb', py: 0.5 }} />
        </Box>
      </Stack>
    </Box>
  );
}

function AiStepperVisual() {
  const steps = [
    { label: 'اختر القسم', done: true },
    { label: 'فلاتر القسم', done: true },
    { label: 'التفاصيل', active: true, num: '2' },
    { label: 'الوسائط', num: '2' },
    { label: 'خيارات المعلن', num: '2' },
    { label: 'الباقة والمراجعة', num: '2' },
  ];

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 320,
        borderRadius: '22px',
        bgcolor: '#ffffff',
        p: 3,
        boxShadow: '0px 12px 32px rgba(15, 23, 41, 0.06)',
      }}
    >
      <Stack spacing={2}>
        {steps.map((step) => (
          <Stack key={step.label} direction="row" alignItems="center" spacing={1.5}>
            <Box
              sx={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 700,
                bgcolor: step.done || step.active ? '#2563eb' : '#f1f5f9',
                color: step.done || step.active ? '#ffffff' : '#64748b',
              }}
            >
              {step.done ? <Icon icon="solar:check-read-linear" width={16} height={16} /> : step.num}
            </Box>
            <Typography
              sx={{
                fontSize: '14px',
                fontWeight: step.done || step.active ? 700 : 500,
                color: step.done || step.active ? '#1e293b' : '#64748b',
              }}
            >
              {step.label}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}

function SuperAdsPhoneVisual() {
  return (
    <Box
      sx={{
        width: 260,
        borderRadius: '32px',
        border: '6px solid #0f172a',
        bgcolor: '#ffffff',
        p: 2,
        boxShadow: '0px 24px 48px rgba(15, 23, 41, 0.16)',
      }}
    >
      <Stack spacing={1.5}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography sx={{ fontSize: '12px', fontWeight: 700, color: '#1e293b' }}>
            أحمد بن فهد
          </Typography>
          <Icon icon="solar:bell-bold" width={14} height={14} style={{ color: '#2563eb' }} />
        </Stack>
        <Box
          sx={{
            borderRadius: '10px',
            bgcolor: '#f1f5f9',
            px: 1.5,
            py: 0.75,
            fontSize: '10px',
            color: '#64748b',
          }}
        >
          ماذا تبحث عنه اليوم؟
        </Box>
        <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#1e293b' }}>
          أقوى الإعلانات
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0.75 }}>
          {['تلميع السيارات', 'مفروشات فاخرة', 'تويوتا لاندكروزر'].map((item) => (
            <Box
              key={item}
              sx={{
                borderRadius: '10px',
                bgcolor: '#eff6ff',
                p: 1,
                textAlign: 'center',
                fontSize: '9px',
                fontWeight: 600,
                color: '#1e293b',
              }}
            >
              {item}
            </Box>
          ))}
        </Box>
        <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#1e293b' }}>
          الأقسام
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0.75 }}>
          {['سيارات', 'عقارات', 'إلكترونيات'].map((cat) => (
            <Box
              key={cat}
              sx={{
                borderRadius: '10px',
                bgcolor: '#0f172a',
                py: 1.5,
                textAlign: 'center',
                fontSize: '10px',
                fontWeight: 600,
                color: '#ffffff',
              }}
            >
              {cat}
            </Box>
          ))}
        </Box>
      </Stack>
    </Box>
  );
}

function ChatVisual() {
  const messages = [
    { text: 'السلام عليكم، هل الإعلان متوفر؟', time: '10:42 ص', sent: false },
    { text: 'نعم متوفر، تفضل بالاتصال.', time: '10:42 ص', sent: true },
    { text: 'ممكن أعاين اليوم؟', time: '10:42 ص', sent: false },
    { text: 'تمام، مساءً بعد العصر.', time: '10:42 ص', sent: true },
  ];

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 340,
        borderRadius: '22px',
        bgcolor: '#ffffff',
        p: 3,
        boxShadow: '0px 12px 32px rgba(15, 23, 41, 0.06)',
      }}
    >
      <Stack spacing={1.5}>
        {messages.map((msg, idx) => (
          <Stack
            key={idx}
            alignItems={msg.sent ? 'flex-end' : 'flex-start'}
            spacing={0.25}
          >
            <Box
              sx={{
                borderRadius: '14px',
                px: 2,
                py: 1,
                fontSize: '13px',
                bgcolor: msg.sent ? '#2563eb' : '#f1f5f9',
                color: msg.sent ? '#ffffff' : '#1e293b',
              }}
            >
              {msg.text}
            </Box>
            <Typography sx={{ fontSize: '10px', color: '#94a3b8' }}>
              {msg.time}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}

function WalletRewardsVisual() {
  return (
    <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="center">
      {/* Wallet Phone */}
      <Box
        sx={{
          width: { xs: 145, sm: 185 },
          borderRadius: '28px',
          border: '5px solid #0f172a',
          bgcolor: '#ffffff',
          p: 1.5,
          boxShadow: '0px 20px 40px rgba(15, 23, 41, 0.14)',
        }}
      >
        <Stack spacing={1.25}>
          <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#1e293b', textAlign: 'center' }}>
            المحفظة
          </Typography>
          <Box
            sx={{
              borderRadius: '14px',
              p: 1.5,
              color: '#ffffff',
              background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
            }}
          >
            <Typography sx={{ fontSize: '9px', color: '#dbeafe' }}>إجمالي الرصيد</Typography>
            <Typography sx={{ fontSize: '18px', fontWeight: 700 }}>103.500 د.ك</Typography>
          </Box>
          <Typography sx={{ fontSize: '10px', fontWeight: 600, color: '#1e293b' }}>
            شراء رصيد
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0.5 }}>
            {['82', '41', '21'].map((amt) => (
              <Box
                key={amt}
                sx={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  py: 0.5,
                  textAlign: 'center',
                  fontSize: '10px',
                  fontWeight: 600,
                  color: '#1e293b',
                }}
              >
                {amt} د.ك
              </Box>
            ))}
          </Box>
        </Stack>
      </Box>

      {/* Rewards Phone */}
      <Box
        sx={{
          width: { xs: 145, sm: 185 },
          borderRadius: '28px',
          border: '5px solid #0f172a',
          bgcolor: '#ffffff',
          p: 1.5,
          boxShadow: '0px 20px 40px rgba(15, 23, 41, 0.14)',
        }}
      >
        <Stack spacing={1.25}>
          <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#1e293b', textAlign: 'center' }}>
            مركز المكافآت
          </Typography>
          <Box
            sx={{
              borderRadius: '14px',
              p: 1.5,
              color: '#ffffff',
              background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
            }}
          >
            <Typography sx={{ fontSize: '9px', color: '#dbeafe' }}>نقاطك الحالية</Typography>
            <Typography sx={{ fontSize: '18px', fontWeight: 700 }}>2,450 نقطة</Typography>
          </Box>
          <Box
            sx={{
              borderRadius: '12px',
              bgcolor: '#0f172a',
              p: 1.25,
              color: '#ffffff',
            }}
          >
            <Typography sx={{ fontSize: '10px', fontWeight: 700, color: '#fbbf24' }}>
              عطلة نهاية الأسبوع:
            </Typography>
            <Typography sx={{ fontSize: '9px', color: '#cbd5e1' }}>
              نقاط مضاعفة!
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Stack>
  );
}

function VerificationVisual() {
  return (
    <Box
      sx={{
        width: 250,
        borderRadius: '32px',
        border: '6px solid #0f172a',
        bgcolor: '#ffffff',
        p: 2,
        boxShadow: '0px 24px 48px rgba(15, 23, 41, 0.16)',
      }}
    >
      <Stack spacing={1.5}>
        <Typography sx={{ fontSize: '13px', fontWeight: 700, color: '#1e293b', textAlign: 'center' }}>
          التحقق والموثوقية
        </Typography>
        <Typography sx={{ fontSize: '10px', color: '#64748b', textAlign: 'center' }}>
          أكمل خطوات التحقق لزيادة موثوقية حسابك
        </Typography>
        <Box sx={{ borderRadius: '14px', border: '1px solid #e2e8f0', p: 1.5 }}>
          <Typography sx={{ fontSize: '12px', fontWeight: 700, color: '#1e293b' }}>
            التحقق من الهوية
          </Typography>
          <Typography sx={{ fontSize: '10px', color: '#64748b', mt: 0.25 }}>
            خطوة أساسية لتوثيق ملكية الحساب
          </Typography>
        </Box>
        <Stack spacing={0.75} sx={{ fontSize: '10px', color: '#475569' }}>
          <Typography sx={{ fontSize: '10px' }}>• شارة موثق تظهر بجانب اسمك</Typography>
          <Typography sx={{ fontSize: '10px' }}>• ثقة أكبر من المشترين والبائعين</Typography>
          <Typography sx={{ fontSize: '10px' }}>• مزايا إضافية في لوحة التحكم</Typography>
        </Stack>
        <Box
          sx={{
            borderRadius: '12px',
            bgcolor: '#2563eb',
            py: 1,
            textAlign: 'center',
            fontSize: '12px',
            fontWeight: 600,
            color: '#ffffff',
          }}
        >
          ابدأ التحقق
        </Box>
      </Stack>
    </Box>
  );
}

const FEATURES_LIST: FeatureShowcaseItem[] = [
  {
    id: 'search',
    badge: 'اكتشف',
    title: 'بحث وفلترة دقيقة',
    description: 'فلاتر مخصصة لكل قسم تساعدك تصل لما تريد بسرعة.',
    bullets: [
      'فلاتر الماركة والموديل والسنة والسعر والحالة',
      'ترتيب النتائج حسب الأحدث أو السعر',
      'حفظ البحث وتنبيهك عند توفر إعلان مطابق',
      'متابعة المعلنين المفضلين',
    ],
    icon: 'solar:magnifer-linear',
    visual: <SearchFilterVisual />,
    reverse: false,
    bgGray: false,
  },
  {
    id: 'ai',
    badge: 'انشر',
    title: 'أنشئ إعلانك بالذكاء الاصطناعي',
    description:
      'ست خطوات واضحة من اختيار القسم حتى النشر، والذكاء الاصطناعي يكتب العنوان والوصف.',
    bullets: [
      'حتى 13 صورة وفيديو عمودي 90 ثانية',
      'خيارات المعلن: مساومة وتقسيط وأوقات الاتصال',
      'معاينة الإعلان قبل النشر',
    ],
    icon: 'solar:stars-bold',
    visual: <AiStepperVisual />,
    reverse: true,
    bgGray: true,
  },
  {
    id: 'super-ads',
    badge: 'ظهور',
    title: 'إعلانات سوبر',
    description: 'أبرز إعلانك في الصفحة الرئيسية وأعلى القسم لمدة 30 يوماً.',
    bullets: [
      'ظهور مميز في الصفحة الرئيسية',
      'رفع الإعلان يومياً إلى أعلى القسم',
      'مشاهدات تصل إلى 10 أضعاف',
      'إشعار الباحثين المطابقين والاتصال داخل التطبيق',
    ],
    icon: 'solar:crown-linear',
    visual: <SuperAdsPhoneVisual />,
    reverse: false,
    bgGray: false,
  },
  {
    id: 'chat',
    badge: 'تواصل',
    title: 'محادثات واتصال داخل التطبيق',
    description: 'تواصل مباشر مع المشترين دون الحاجة إلى مشاركة رقم هاتفك.',
    bullets: [
      'رسائل فورية بخصوص كل إعلان',
      'اتصال داخل التطبيق',
      'التحكم في إظهار رقم الهاتف',
    ],
    icon: 'solar:chat-round-dots-linear',
    visual: <ChatVisual />,
    reverse: true,
    bgGray: true,
  },
  {
    id: 'wallet',
    badge: 'ادفع واكسب',
    title: 'محفظة، نقاط، ومكافآت',
    description: 'اشحن رصيدك وادفع بأمان، واكسب نقاطاً على نشاطك.',
    bullets: [
      'شراء رصيد بالبطاقة أو Apple Pay',
      'سجل عمليات كامل',
      'نقاط ومستويات برونزي وفضي وذهبي',
      'كود دعوة لك ولأصدقائك',
    ],
    icon: 'solar:wallet-linear',
    visual: <WalletRewardsVisual />,
    reverse: false,
    bgGray: false,
  },
  {
    id: 'verification',
    badge: 'ثقة',
    title: 'توثيق وخصوصية',
    description: 'وثّق حسابك وتحكم بما يظهر للآخرين.',
    bullets: [
      'توثيق الهاتف والبريد والهوية',
      'شارة «موثّق» على ملفك',
      'مصادقة ثنائية وأجهزة موثوقة',
      'تنزيل بياناتك أو حذف حسابك',
    ],
    icon: 'solar:shield-check-linear',
    visual: <VerificationVisual />,
    reverse: true,
    bgGray: true,
  },
];

export default function FeaturesView() {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: 'column', bgcolor: '#ffffff' }}>
      <Box component="main" sx={{ flex: 1 }}>
        <FeaturesHeroSection />
        {FEATURES_LIST.map((item) => (
          <FeatureShowcaseRow key={item.id} {...item} />
        ))}
        {/* Ready to Start CTA */}
        <Box component="section" sx={{ width: '100%', bgcolor: '#2563eb', py: 7, color: '#ffffff' }}>
          <Container maxWidth="md">
            <Stack spacing={2.5} alignItems="center" textAlign="center">
              <Typography sx={{ fontSize: { xs: '28px', sm: '36px' }, fontWeight: 700 }}>
                جاهز تبدأ؟
              </Typography>
              <Button
                component={Link}
                href="/auth/register"
                variant="contained"
                sx={{
                  height: 48,
                  borderRadius: '14px',
                  bgcolor: '#ffffff',
                  px: 4,
                  fontSize: '15px',
                  fontWeight: 600,
                  color: '#2563eb',
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#f8fafc' },
                }}
              >
                أنشئ حسابك مجاناً
              </Button>
            </Stack>
          </Container>
        </Box>
      </Box>
      <PublicFooter />
    </Box>
  );
}
