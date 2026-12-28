import AdDetailsView from 'src/public-site/ads/AdDetailsView';

export default async function AdDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <AdDetailsView id={id} />;
}
