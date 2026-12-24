import Image from 'next/image';

import { Link } from 'src/i18n/routing';

type Props = {
  variant?: 'full' | 'mark';
};

export default function Logo({ variant = 'full' }: Props) {
  if (variant === 'mark') {
    return (
      <Link href="/" aria-label="بيعات">
        <Image src="/logo/mark.png" alt="بيعات" width={36} height={36} priority />
      </Link>
    );
  }

  return (
    <Link href="/" aria-label="بيعات">
      <Image src="/logo/logo.png" alt="بيعات" width={106} height={40} priority />
    </Link>
  );
}
