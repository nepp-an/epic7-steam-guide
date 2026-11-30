import type { Metadata } from 'next';
import { TierResourcesView } from '@/components/pages/TierResourcesView';
import { pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Epic Seven Tier List Resources — PvE, RTA & Guild War',
  description:
    'Compare Epic Seven tier-list sources by mode: PvE, RTA and Guild War, with source dates, methods, limits and direct links. This page does not invent letter grades, and the Guild War full board is not verified.',
  path: '/tier-list/',
  locale: 'en',
  absoluteTitle: true,
  alternateLocales: ['en'],
});

export default function Page() {
  return <TierResourcesView />;
}
