'use client';

import React, { useState } from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import SectionTitle from './SectionTitle';
import { MotionCard } from './MotionPrimitives';

export interface FaqItemData {
  question: string;
  answer: string;
}

const DEFAULT_FAQ_ITEMS: FaqItemData[] = [
  {
    question: 'كيف أنشر إعلاني على بيعات؟',
    answer:
      'سجّل حسابك، اضغط «أضف إعلان»، ارفع الصور وأكمل البيانات (أو دع الذكاء الاصطناعي يقترحها)، ثم اختر نوع الإعلان وانشر.',
  },
  {
    question: 'كيف يعمل الإعلان العادي؟',
    answer:
      'الإعلان العادي مجاني تماماً ويظهر في نتائج البحث والأقسام المناسبة لمدة 30 يوماً، مع إمكانية تعديله أو ترقيته لإعلان سوبر في أي وقت.',
  },
  {
    question: 'كيف أوثّق حسابي؟',
    answer:
      'من إعدادات الحساب، اختر «توثيق الحساب»، وأكمل التحقق عبر الهوية أو السجل التجاري لتحصل على شارة الثقة وتزيد موثوقية إعلاناتك.',
  },
  {
    question: 'ما طرق الدفع المتاحة؟',
    answer:
      'ندعم الدفع الإلكتروني عبر البطاقات البنكية (مدى، فيزا، ماستركارد)، Apple Pay، بالإضافة إلى المحفظة الداخلية ونقاط المكافآت.',
  },
  {
    question: 'كيف أكسب النقاط؟',
    answer:
      'تكسب النقاط تلقائياً عند تسجيل الدخول اليومي، نشر الإعلانات، إكمال ملفك الشخصي، ودعوة أصدقائك للانضمام إلى بيعات.',
  },
];

interface FaqSectionProps {
  items?: FaqItemData[];
  title?: string;
  subtitle?: string;
}

export default function FaqSection({
  items = DEFAULT_FAQ_ITEMS,
  title = 'أسئلة شائعة',
  subtitle = 'إجابات سريعة عن النشر والدفع والتوثيق',
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <Box component="section" id="faq" sx={{ width: '100%', bgcolor: '#f8fafc', py: 8 }}>
      <Container maxWidth="md">
        <Stack spacing={4}>
          <SectionTitle title={title} subtitle={subtitle} />

          <Stack spacing={2}>
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <MotionCard key={item.question} index={idx} hoverLift={false}>
                  <Box
                    sx={{
                      borderRadius: '20px',
                      border: '1px solid #e8eef5',
                      bgcolor: '#ffffff',
                      px: 3,
                      py: 2.5,
                      transition: 'box-shadow 0.2s',
                      '&:hover': { boxShadow: '0px 4px 12px rgba(15, 23, 41, 0.05)' },
                    }}
                  >
                  <Box
                    component="button"
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    sx={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 1.5,
                      border: 'none',
                      bgcolor: 'transparent',
                      p: 0,
                      cursor: 'pointer',
                      textAlign: 'right',
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: { xs: '16px', sm: '18px' },
                        fontWeight: 600,
                        lineHeight: '28px',
                        color: '#1e293b',
                      }}
                    >
                      {item.question}
                    </Typography>
                    <Icon
                      icon={
                        isOpen
                          ? 'solar:alt-arrow-up-linear'
                          : 'solar:alt-arrow-down-linear'
                      }
                      width={22}
                      height={22}
                      style={{ flexShrink: 0, color: '#64748b' }}
                    />
                  </Box>

                  {isOpen && (
                    <Typography
                      sx={{
                        mt: 1.5,
                        fontSize: '15px',
                        lineHeight: '26px',
                        color: '#64748b',
                      }}
                    >
                      {item.answer}
                    </Typography>
                  )}
                </Box>
                </MotionCard>
              );
            })}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
