import Image from 'next/image';
import { cn } from '@/lib/utils';

/** The restaurant's own logo. White and yellow lettering, so it needs a dark or red background. */
export default function Logo({ alt, className, priority }: { alt: string; className?: string; priority?: boolean }) {
  return (
    <Image src="/images/logo.png" alt={alt} width={1200} height={284} priority={priority} sizes="320px" className={cn('h-9 w-auto', className)} />
  );
}
