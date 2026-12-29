'use client';

import Button from '@mui/material/Button';
import { colors } from 'src/theme/tokens';
import { useLocale, useTranslations } from 'next-intl';
import LanguageIcon from '@mui/icons-material/Language';
import { localesSettings } from 'src/i18n/config-locale';
import { useRouter, usePathname } from 'src/i18n/routing';

type Props = {
  light?: boolean;
  compact?: boolean;
  onSwitch?: () => void;
};

export default function LanguageSwitch({ light = false, compact = false, onSwitch }: Props) {
  const t = useTranslations('Header');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const nextLocale = locale === 'ar' ? 'en' : 'ar';
  const nextLabel = localesSettings[nextLocale].label;
  const shortLabel = nextLocale === 'ar' ? 'ع' : 'EN';

  const handleSwitch = () => {
    const { search } = window.location;
    router.replace(`${pathname}${search}`, { locale: nextLocale });
    onSwitch?.();
  };

  return (
    <Button
      onClick={handleSwitch}
      aria-label={t('changeLanguage')}
      startIcon={<LanguageIcon sx={{ fontSize: compact ? 20 : 18 }} />}
      sx={{
        minWidth: 0,
        px: compact ? 1 : 1.5,
        color: light ? colors.white : colors.ink,
        fontWeight: 600,
        whiteSpace: 'nowrap',
      }}
    >
      {compact ? shortLabel : nextLabel}
    </Button>
  );
}
