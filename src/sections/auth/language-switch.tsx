'use client';

import Button from '@mui/material/Button';
import { useLocale } from 'next-intl';

import { usePathname, useRouter } from 'src/i18n/routing';
import { colors } from 'src/theme/tokens';

type Props = {
  light?: boolean;
};

export default function LanguageSwitch({ light = false }: Props) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const nextLocale = locale === 'ar' ? 'en' : 'ar';

  return (
    <Button
      onClick={() => router.replace(pathname, { locale: nextLocale })}
      sx={{
        minWidth: 0,
        px: 1.5,
        color: light ? colors.white : colors.ink,
        fontWeight: 600,
      }}
    >
      {nextLocale === 'ar' ? 'العربية' : 'English'}
    </Button>
  );
}
