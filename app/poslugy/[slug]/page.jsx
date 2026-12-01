import { notFound } from 'next/navigation';
import { BRAND, SERVICES } from '../../client';
import ServiceView from './ServiceView';

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  return { title: s ? `${s.title} — ${BRAND.name}` : BRAND.name };
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!SERVICES.some((s) => s.slug === slug)) notFound();
  return <ServiceView slug={slug} />;
}
