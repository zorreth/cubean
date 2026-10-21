import { db } from '@/db';
import { notFound } from 'next/navigation';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const user = await db.query.user.findFirst({
    where: { OR: [{ id }, { username: id }] },
  });

  if (!user) notFound();

  return <span>{user.name}</span>;
}
