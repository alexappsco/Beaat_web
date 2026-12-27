import { Suspense } from 'react';

import VerifyView from 'src/sections/auth/verify-view';

export default function VerifyPage() {
  return (
    <Suspense>
      <VerifyView />
    </Suspense>
  );
}