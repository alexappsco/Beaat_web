'use client';

import React from 'react';
import { Box } from '@mui/material';
import PublicFooter from '../components/PublicFooter';
import AppCtaSection from '../components/AppCtaSection';
import FeaturesHeroSection from './FeaturesHeroSection';
import FeatureShowcaseRow, { FeatureShowcaseItem } from './FeatureShowcaseRow';

const FEATURES_LIST: FeatureShowcaseItem[] = [
  {
    id: 'search',
    badge: 'بحث ذكي',
    title: 'بحث وفلاتر دقيقة',
    description:
      'اعثر على ما تبحث عنه في ثوانٍ باستخدام فلاتر المدينة، السعر، القسم، والحالة مع ترتيب ذكي للنتائج.',
    bullets: [
      'بحث فوري بالكلمات المفتاحية',
      'تصفية حسب المدينة والحي',
      'حفظ عمليات البحث المفضلة',
    ],
    icon: 'solar:magnifer-bold-duotone',
    highlightValue: '+45,000',
    highlightLabel: 'إعلان يمكن تصفيته بدقة',
    reverse: false,
    bgGray: false,
  },
  {
    id: 'ai',
    badge: 'الذكاء الاصطناعي',
    title: 'أنشئ إعلانك بالذكاء الاصطناعي',
    description:
      'ارفع صور المنتج فقط ودع الذكاء الاصطناعي يقترح العنوان الجذاب، الوصف التفصيلي، والقسم الأنسب تلقائياً.',
    bullets: [
      'توليد عنوان ووصف احترافي في ثوانٍ',
      'اقتراح السعر والتصنيف المناسب',
      'توفير 80% من وقت كتابة الإعلان',
    ],
    icon: 'solar:magic-stick-3-bold-duotone',
    highlightValue: '30 ثانية',
    highlightLabel: 'متوسط وقت نشر الإعلان',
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
