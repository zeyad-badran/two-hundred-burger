'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart-context';
import { useI18n } from '@/lib/i18n-context';
import { menuImage } from '@/lib/menu-images';
import { useMenuItems } from '@/lib/use-menu-items';

/** One item, one big photograph. The picture opens from a flat slot as you reach it. */
export default function Feature() {
  const { dict, locale } = useI18n();
  const { addItem } = useCart();
  const item = useMenuItems().find((entry) => entry.id === 'crispy-chicken');
  const photo = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: photo, offset: ['start 90%', 'start 25%'] });
  const clipPath = useTransform(scrollYProgress, [0, 1], reduced ? ['inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'] : ['inset(38% 0% 38% 0%)', 'inset(0% 0% 0% 0%)']);
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1.18, 1]);

  if (!item) return null;

  return (
    <section id="feature" className="overflow-hidden bg-ketchup text-paper-light">
      <div className="grid lg:min-h-[46rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <div className="order-2 flex flex-col justify-center py-14 pe-5 ps-[max(clamp(1.25rem,4vw,2.5rem),calc((100vw-1360px)/2+2.5rem))] lg:order-1 lg:py-24 lg:pe-12">
          <h2 className="type-flat text-[min(2.5rem,11vw)] lg:text-[3.25rem]">{item.name}</h2>
          <p className="mt-5 max-w-[38ch] text-lg leading-relaxed">{item.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <p className="figures flex items-baseline gap-1.5">
              <span className="type-tall text-[3.5rem]">{Number(item.price).toFixed(2)}</span>
              <span className="text-base font-semibold">{dict.ui.menu.currency}</span>
            </p>
            <Button
              variant="cheese"
              size="xl"
              onClick={() => addItem({ id: item.id, name: item.name, price: item.price, image: menuImage(item.image) })}
            >
              {dict.ui.menu.addToCart}
            </Button>
          </div>
        </div>
        <motion.div ref={photo} style={{ clipPath }} className="relative order-1 aspect-[4/5] overflow-hidden md:aspect-[16/10] lg:order-2 lg:aspect-auto">
          <motion.div style={{ scale }} className="absolute inset-0">
            <Image
              src="/images/kitchen/crispy-chicken.webp"
              alt={locale === 'ar' ? 'برغر دجاج مقرمش مع مخلل وخس وصوص' : 'Crispy chicken burger with pickles, lettuce and sauce'}
              fill
              sizes="(max-width: 1024px) 100vw, 62vw"
              className="object-cover object-[38%_50%]"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
