'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import CheckIcon from '@mui/icons-material/Check';
import { useTranslations } from 'next-intl';

import { useAuth } from 'src/auth/auth-context';
import { Link } from 'src/i18n/routing';
import { paths } from 'src/routes/paths';
import { colors } from 'src/theme/tokens';

type Props = {
  title: string;
  hint: string;
  showAddAd?: boolean;
  showProfile?: boolean;
};

export default function AccountPageHeader({
  title,
  hint,
  showAddAd = false,
  showProfile = true,
}: Props) {
  const t = useTranslations('Account');
  const { user } = useAuth();

  if (!user) return null;

  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      justifyContent="space-between"
      alignItems={{ xs: 'stretch', sm: 'flex-start' }}
      spacing={2}
    >
      <Box sx={{ textAlign: 'start' }}>
        <Typography sx={{ fontSize: 28, fontWeight: 700, color: colors.ink }}>{title}</Typography>
        <Typography sx={{ color: colors.muted, fontSize: 14 }}>{hint}</Typography>
      </Box>

      {(showProfile || showAddAd) && (
        <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="flex-end">
          {/* {showProfile && (
            <>
              <Box sx={{ position: 'relative' }}>
                <Avatar src={user.avatar} alt={user.name} sx={{ width: 52, height: 52 }} />
                {user.verified && (
                  <Box
                    sx={{
                      position: 'absolute',
                      insetInlineEnd: -2,
                      bottom: -2,
                      width: 16,
                      height: 16,
                      borderRadius: '50%',
                      bgcolor: colors.primary,
                      color: colors.white,
                      display: 'grid',
                      placeItems: 'center',
                      border: `2px solid ${colors.white}`,
                    }}
                  >
                    <CheckIcon sx={{ fontSize: 10 }} />
                  </Box>
                )}
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontWeight: 700, color: colors.ink }}>{user.name}</Typography>
                <Typography sx={{ fontSize: 13, color: colors.muted }}>
                  {t('verifiedMember', { year: user.memberSince })}
                </Typography>
              </Box>
            </>
          )} */}
          {showAddAd && (
            <Button
              component={Link}
              href={paths.account.adsNew}
              variant="contained"
              sx={{ borderRadius: '12px', whiteSpace: 'nowrap', flexShrink: 0 }}
            >
              {t('addAd')}
            </Button>
          )}
        </Stack>
      )}
    </Stack>
  );
}
