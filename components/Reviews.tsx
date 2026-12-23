'use client';

import { Star } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { useI18n } from '@/lib/i18n-context';
import { useWaiting } from '@/lib/use-waiting';

/** The Google rating, taken from the restaurant's listing. No invented quotes. */
export default function Reviews() {
  const { dict, locale } = useI18n();
  const { ref, waiting } = useWaiting<HTMLDivElement>(0.8);
  const { rating } = dict.google;
  const row = (fill: string) => Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-10 w-10 shrink-0 md:h-12 md:w-12 xl:h-16 xl:w-16" strokeWidth={1.25} fill={fill} />);

  return (
    <section id="reviews" className="bg-paper-light py-20 text-crust md:py-28">
      <div className="container grid gap-8 md:grid-cols-12 md:items-center md:gap-10">
        <p dir="ltr" className="figures type-flat text-[min(9rem,38vw)] !leading-[0.8] text-ketchup md:col-span-6 md:text-[min(17rem,18.5vw)] rtl:text-end">{rating}</p>
        <div className="md:col-span-6">
          <div ref={ref} data-waiting={waiting} className="relative w-fit text-ketchup" role="img" aria-label={locale === 'ar' ? `${rating} من 5` : `${rating} out of 5`}>
            <div className="flex gap-1" aria-hidden="true">{row('none')}</div>
            <div className="stars-fill absolute inset-0" aria-hidden="true">
              <div className="flex gap-1 overflow-hidden" style={{ width: `${(rating / 5) * 100}%` }}>{row('currentColor')}</div>
            </div>
          </div>
          <h2 className="type-flat mt-6 text-[2rem] md:text-[2.75rem]">{dict.ui.reviews.title}</h2>
          <p className="mt-4 text-lg">{dict.ui.reviews.perPerson}</p>
          <a href={dict.address.mapLink} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: 'outline', size: 'lg', className: 'mt-7' })}>
            {dict.ui.reviews.readOnGoogle}
          </a>
        </div>
      </div>
    </section>
  );
}
