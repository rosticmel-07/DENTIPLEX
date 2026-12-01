import { notFound } from 'next/navigation';
import { DOCTORS } from '../../client';
import { DoctorView } from '../../Pages';

export function generateStaticParams() {
  return DOCTORS.map((d) => ({ id: d.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const d = DOCTORS.find((x) => x.id === id);
  return { title: d ? `${d.name} — ${d.role.toLowerCase()} · Dentiplex` : 'Dentiplex' };
}

export default async function Page({ params }) {
  const { id } = await params;
  if (!DOCTORS.some((d) => d.id === id)) notFound();
  return <DoctorView id={id} />;
}
