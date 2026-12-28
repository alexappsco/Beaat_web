'use client';

import React, { useMemo, useState } from 'react';
import { Box, Button, Container, InputBase, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import PublicFooter from '../components/PublicFooter';
import FaqSection, { FaqItemData } from '../components/FaqSection';
import SectionTitle from '../components/SectionTitle';
import { MotionCard, MotionHeading, MotionTypewriter } from '../components/MotionPrimitives';

const HELP_TOPICS = [
  {
    title: 'البدء مع بيعات',
    description: 'إنشاء الحساب وتسجيل الدخول وإعداد ملفك.',
    icon: 'solar:user-plus-linear',
  },
  {
    title: 'نشر الإعلانات',
    description: 'خطوات النشر والصور والذكاء الاصطناعي.',
    icon: 'solar:megaphone-linear',
  },
  {
    title: 'الباقات والدفع',
    description: 'إعلانات سوبر وكود الخصم وطرق الدفع.',
    icon: 'solar:card-linear',
  },
  {
    title: 'التوثيق',
    description: 'توثيق الهاتف والبريد والهوية.',
    icon: 'solar:shield-check-linear',
  },
  {
    title: 'النقاط والمكافآت',
    description: 'كسب النقاط واستبدالها وكود الدعوة.',
    icon: 'solar:gift-linear',
  },
  {
    title: 'الخصوصية والأمان',
    description: 'إعدادات الخصوصية والمصادقة الثنائية.',
    icon: 'solar:lock-keyhole-linear',
  },
];

const HELP_FAQ_ITEMS: FaqItemData[] = [
  {
    question: 'كيف أنشر إعلاني؟',
    answer: 'سجّل حسابك، اضغط «أضف إعلان»، أكمل الخطوات ثم انشر.',
  },
  {
    question: 'كيف أوثّق حسابي؟',
    answer: 'من إعدادات الحساب، اختر «توثيق الحساب» وأكمل التحقق.',
  },
  {
    question: 'كيف أغيّر رقم هاتفي؟',
    answer: 'من إعدادات الحساب، يمكنك تحديث رقم الهاتف بعد التحقق برمز OTP.',
  },
  {
    question: 'كيف أحذف حسابي؟',
    answer: 'من إعدادات الخصوصية والأمان، اختر «حذف الحساب» وتأكيد الطلب.',
  },
  {
    question: 'كيف أبلّغ عن إعلان مخالف؟',
    answer: 'افتح الإعلان واضغط على زر «إبلاغ» واختر سبب المخالفة.',
  },
];

export default function HelpView() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaq = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return HELP_FAQ_ITEMS;
    return HELP_FAQ_ITEMS.filter(
      (item) =>
        item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: 'column', bgcolor: '#ffffff' }}>
      <Box component="main" sx={{ flex: 1 }}>
        {/* Hero */}
        <Box
          component="section"
          sx={{
            width: '100%',
            background: 'linear-gradient(180deg, #e6eeff 0%, #f8fafc 100%)',
            py: 8,
          }}
        >
          <Container maxWidth="md">
            <Stack spacing={3} alignItems="center" textAlign="center">
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '32px', sm: '46px' },
                  fontWeight: 700,
                  lineHeight: { xs: '44px', sm: '62px' },
                  color: '#1e293b',
                  minHeight: { xs: 44, sm: 62 },
                }}
              >
                <MotionTypewriter lines={[{ text: 'كيف يمكننا مساعدتك؟' }]} />
              </Typography>

              <Typography sx={{ fontSize: { xs: '16px', sm: '18px' }, color: '#64748b' }}>
                ابحث في الأسئلة الشائعة أو تصفح المواضيع التالية
              </Typography>

              {/* Search Bar */}
              <Box
                sx={{
                  width: '100%',
                  maxWidth: 560,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  borderRadius: '18px',
                  border: '1px solid #e2e8f0',
                  bgcolor: '#ffffff',
                  px: 2.5,
                  py: 1.25,
                  boxShadow: '0px 8px 24px rgba(15, 23, 41, 0.06)',
                }}
              >
                <Icon icon="solar:magnifer-linear" width={20} height={20} style={{ color: '#94a3b8' }} />
                <InputBase
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث عن سؤال أو موضوع..."
                  sx={{ flex: 1, fontSize: '15px', color: '#1e293b' }}
                />
              </Box>
            </Stack>
          </Container>
        </Box>

        {/* Topics */}
        <Box component="section" sx={{ width: '100%', bgcolor: '#ffffff', py: 8 }}>
          <Container maxWidth="lg">
            <Stack spacing={4}>
              <SectionTitle
                title="تصفح حسب الموضوع"
                subtitle="اختر القسم الأقرب لسؤالك"
              />

              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
                  gap: 2.5,
                }}
              >
                {HELP_TOPICS.map((topic, idx) => (
                  <MotionCard key={topic.title} index={idx} style={{ height: '100%' }}>
                    <Box
                      component="a"
                      href="#faq"
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 1.5,
                        borderRadius: '22px',
                        border: '1px solid #e8eef5',
                        bgcolor: '#f8fafc',
                        p: 3,
                        transition: 'border-color 0.2s, background-color 0.2s, box-shadow 0.2s',
                        '&:hover': {
                          borderColor: '#bfdbfe',
                          bgcolor: '#ffffff',
                          boxShadow: '0px 8px 24px rgba(37, 99, 235, 0.08)',
                        },
                      }}
                    >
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
                        <Icon icon={topic.icon} width={24} height={24} />
                      </Box>
                      <Typography sx={{ fontSize: '18px', fontWeight: 700, color: '#1e293b' }}>
                        {topic.title}
                      </Typography>
                      <Typography sx={{ fontSize: '14px', lineHeight: '24px', color: '#64748b' }}>
                        {topic.description}
                      </Typography>
                    </Box>
                  </MotionCard>
                ))}
              </Box>
            </Stack>
          </Container>
        </Box>

        {/* FAQ */}
        <FaqSection
          title="الأسئلة الأكثر شيوعاً"
          subtitle="إجابات سريعة"
          items={filteredFaq.length > 0 ? filteredFaq : HELP_FAQ_ITEMS}
        />

        {/* Contact Support */}
        <Box component="section" sx={{ width: '100%', bgcolor: '#ffffff', py: 8 }}>
          <Container maxWidth="lg">
            <Stack spacing={4}>
              <SectionTitle
                title="لم تجد إجابتك؟"
                subtitle="فريق الدعم جاهز لمساعدتك"
              />

              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
                  gap: 2.5,
                }}
              >
                {[
                  {
                    title: 'مراسلة الدعم',
                    subtitle: 'أرسل لنا رسالة من داخل حسابك',
                    icon: 'solar:chat-round-dots-linear',
                  },
                  {
                    title: 'البريد الإلكتروني',
                    subtitle: 'راسلنا وسنرد في أقرب وقت',
                    icon: 'solar:letter-linear',
                  },
                  {
                    title: 'تطبيق بيعات',
                    subtitle: 'الدعم متاح أيضاً من داخل التطبيق',
                    icon: 'solar:smartphone-linear',
                  },
                ].map((item, idx) => (
                  <MotionCard key={item.title} index={idx} style={{ height: '100%' }}>
                    <Box
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 1.5,
                        borderRadius: '22px',
                        border: '1px solid #e8eef5',
                        bgcolor: '#ffffff',
                        p: 3.5,
                        boxShadow: '0px 4px 12px rgba(15, 23, 41, 0.04)',
                      }}
                    >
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
                        <Icon icon={item.icon} width={24} height={24} />
                      </Box>
                      <Typography sx={{ fontSize: '18px', fontWeight: 700, color: '#1e293b' }}>
                        {item.title}
                      </Typography>
                      <Typography sx={{ fontSize: '14px', color: '#64748b' }}>
                        {item.subtitle}
                      </Typography>
                    </Box>
                  </MotionCard>
                ))}
              </Box>
            </Stack>
          </Container>
        </Box>
      </Box>
      <PublicFooter />
    </Box>
  );
}
