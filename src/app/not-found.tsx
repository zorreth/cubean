import { buttonVariants } from '@/components/ui/button';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Not Found – Cubean',
};

export default function NotFound() {
  return (
    <div className="flex flex-col gap-4 items-center justify-center flex-1">
      <h1 className="font-bold text-3xl">404 Not Found</h1>
      <p>We couldn&apos;t find that page.</p>
      <div>
        <Link href="/" className={buttonVariants({ variant: 'link' })}>
          Back to the timer
        </Link>
      </div>
    </div>
  );
}
