'use client';

import React from 'react';
import { Box } from '@mui/material';
import PublicFooter from '../components/PublicFooter';
import PackagesSection from '../components/PackagesSection';
import FaqSection from '../components/FaqSection';
import AppCtaSection from '../components/AppCtaSection';
import HeroSection from './HeroSection';
import CategoriesSection from './CategoriesSection';
import HowItWorksSection from './HowItWorksSection';
import FeaturesSection from './FeaturesSection';
import SuperAdsSection from './SuperAdsSection';
import RewardsSection from './RewardsSection';
import SellersSection from './SellersSection';

export default function HomeView() {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: 'column', bgcolor: '#ffffff' }}>
      <Box component="main" sx={{ flex: 1 }}>
        <HeroSection />
        <CategoriesSection />
        <HowItWorksSection />
        <FeaturesSection />
        <SuperAdsSection />
        <RewardsSection />
        <SellersSection />
        <PackagesSection />
        <FaqSection />
        <AppCtaSection />
      </Box>
      <PublicFooter />
    </Box>
  );
}
