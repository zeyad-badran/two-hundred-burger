'use client';

import { useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { buttonVariants } from '@/components/ui/button';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { useI18n } from '@/lib/i18n-context';

// Each letter: width axis, resting height, and how far it gives when pressed.
// The middle letters sit under the burger, so they rest widest and shortest.
const LETTERS = [
  { char: 'S', w: '72%', h: 2.15, give: 0.93 },
  { char: 'M', w: '78%', h: 1.7, give: 0.88 },
  { char: 'A', w: '112%', h: 1.12, give: 0.82 },
  { char: 'S', w: '140%', h: 0.96, give: 0.78 },
  { char: 'H', w: '112%', h: 1.12, give: 0.82 },
  { char: 'E', w: '78%', h: 1.7, give: 0.88 },
  { char: 'D', w: '72%', h: 2.15, give: 0.93 },
];

export default function Hero() {
  const { dict, locale } = useI18n();
  const [pressed, setPressed] = useState(false);
  const release = () => setPressed(false);

  // Scrolling away keeps pressing: the word flattens and the burger sinks with it.
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (reduced || !stage.current) return;
    stage.current.style.setProperty('--p', Math.min(1, v * 1.3).toFixed(4));
    stage.current.classList.toggle('is-scrolling', v > 0.001);
  });

  return (
    <section ref={section} id="top" className="relative overflow-hidden bg-ketchup pt-28 text-paper-light md:pt-32">
      <h1 className="sr-only">{dict.ui.hero.heading}</h1>

      <div ref={stage} className={`smash-stage ${pressed ? 'is-pressed' : ''}`}>
        <button
          type="button"
          aria-label={dict.ui.hero.pressLabel}
          className="smash-burger cursor-pointer"
          onPointerDown={() => setPressed(true)}
          onPointerUp={release}
          onPointerLeave={release}
          onPointerCancel={release}
          onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && setPressed(true)}
          onKeyUp={release}
          onBlur={release}
        >
          <Image
            src="/images/hero/smash-burger.webp"
            alt=""
            width={1300}
            height={1090}
            priority
            draggable={false}
            sizes="(max-width: 767px) 70vw, 40vw"
            className="h-auto w-full"
          />
        </button>

        <div className="smash-word pointer-events-none text-paper-light" aria-hidden="true">
          {locale === 'ar' ? (
            <span className="smash-kashida">سمــــــــاش</span>
          ) : (
            LETTERS.map(({ char, w, h, give }, i) => (
              <span
                key={i}
                className="smash-letter"
                style={{ '--w': w, '--h': h, '--give': give } as CSSProperties}
              >
                {char}
              </span>
            ))
          )}
        </div>
      </div>

      <div className="container grid gap-6 pb-14 pt-7 md:grid-cols-2 md:items-center md:gap-8 xl:grid-cols-[1fr_1fr_auto] xl:gap-10 md:pb-16">
        <p aria-hidden="true" className="type-flat text-[1.75rem] md:text-[2.25rem]">
          {dict.ui.hero.subheading}
        </p>
        <p className="max-w-[46ch] text-lg leading-relaxed">{dict.ui.hero.intro}</p>
        <div className="flex flex-wrap gap-3 md:col-span-2 xl:col-span-1">
          <a
            href={dict.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: 'cheese', size: 'xl', className: 'w-full sm:w-auto' })}
          >
            <WhatsAppIcon />
            {dict.ui.hero.orderWhatsapp}
          </a>
          <a href="#menu" className={buttonVariants({ variant: 'outlineLight', size: 'xl', className: 'w-full sm:w-auto' })}>
            {dict.ui.hero.viewMenu}
          </a>
        </div>
      </div>
    </section>
  );
}
