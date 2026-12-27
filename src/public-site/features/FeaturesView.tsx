'use client';

import React from 'react';
import { Box, Slider, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import PublicFooter from '../components/PublicFooter';
import AppCtaSection from '../components/AppCtaSection';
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
    badge: 'وصول مضاعف',
    title: 'إعلانات سوبر',
    description:
      'ميّز إعلانك ليظهر في مقدمة نتائج البحث والصفحة الرئيسية، واحصل على مشاهدات وتفاعل أعلى.',
    bullets: [
      'أولوية الظهور في أعلى النتائج',
      'شارة سوبر مميزة تجذب المشترين',
      'تقارير أداء ومشاهدات لحظية',
    ],
    icon: 'solar:crown-bold-duotone',
    highlightValue: '5x',
    highlightLabel: 'مشاهدات أكثر مقارنة بالإعلان العادي',
    reverse: false,
    bgGray: false,
  },
  {
    id: 'chat',
    badge: 'تواصل آمن',
    title: 'محادثات واتصال داخل التطبيق',
    description:
      'تواصل مع المشترين والبائعين عبر محادثة فورية آمنة أو اتصال مباشر دون كشف رقمك الشخصي إلا برغبتك.',
    bullets: [
      'إشعارات فورية للرسائل الجديدة',
      'مشاركة الصور والموقع بسهولة',
      'حماية كاملة لخصوصية رقمك',
    ],
    icon: 'solar:chat-round-dots-bold-duotone',
    highlightValue: 'فوري',
    highlightLabel: 'تواصل مباشر وآمن على مدار الساعة',
    reverse: true,
    bgGray: true,
  },
  {
    id: 'stores',
    badge: 'للمعارض والشركات',
    title: 'حسابات متاجر وإعلانات',
    description:
      'أدر مخزونك ومعرضك باحترافية عبر صفحة متجر مخصصة، إحصائيات متقدمة، وإدارة كاملة للإعلانات.',
    bullets: [
      'صفحة متجر خاصة بهويتك التجارية',
      'لوحة تحكم لمتابعة المشاهدات والاتصالات',
      'باقات مرنة تناسب حجم عملك',
    ],
    icon: 'solar:shop-bold-duotone',
    highlightValue: '100%',
    highlightLabel: 'إدارة احترافية لمتجرك وإعلاناتك',
    reverse: false,
    bgGray: false,
  },
  {
    id: 'verification',
    badge: 'أمان وثقة',
    title: 'توثيق وخصوصية',
    description:
      'نظام توثيق موثوق للحسابات يمنحك شارة الثقة ويزيد من مصداقية إعلاناتك أمام المشترين.',
    bullets: [
      'توثيق الهوية أو السجل التجاري',
      'شارة بائع موثوق على جميع إعلاناتك',
      'مراجعة مستمرة لضمان جودة الإعلانات',
    ],
    icon: 'solar:shield-check-bold-duotone',
    highlightValue: '99%',
    highlightLabel: 'نسبة رضا المستخدمين عن الأمان',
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
        <AppCtaSection />
      </Box>
      <PublicFooter />
    </Box>
  );
}
