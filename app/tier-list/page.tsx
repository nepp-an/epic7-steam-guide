import type { Metadata } from 'next';
import { TierResourcesView } from '@/components/pages/TierResourcesView';
import { pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Epic Seven Tier List — PvE, RTA, Guild War & Foundry Starters',
  description:
    'Epic Seven tier list resources by mode: dated PvE clear samples, Guild War references, RTA data, and Foundry starter priorities. Sourced community samples with limits — not invented letter grades.',
  path: '/tier-list/',
  locale: 'en',
  absoluteTitle: true,
  alternateLocales: ['en'],
});

export default function Page() {
  return <TierResourcesView />;
}
