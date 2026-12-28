import { Suspense } from 'react';
import BrowseResultsView from 'src/public-site/ads/BrowseResultsView';

export default function AdsPage() {
  return (
    <Suspense fallback={null}>
      <BrowseResultsView />
    </Suspense>
  );
}
