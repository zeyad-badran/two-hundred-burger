'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionStyle } from 'framer-motion';
import { useI18n } from '@/lib/i18n-context';

/**
 * Press, sear, stack.
 * The section pins for two extra screens. One scroll value flattens the photo
 * window (tall and narrow to low and wide) and widens the step names. Phones and
 * upright tablets stack it: heading, photo, steps. Wider screens put the photo beside.
 * With reduced motion, or on a phone held sideways, it is a plain list. That choice
 * is made in CSS so the server and the browser always render the same markup.
 */
export default function About() {
  const { dict, locale } = useI18n();
  const t = dict.ui.about;
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const steps = [
    { title: t.feature1Title, text: t.feature1Desc, src: '/images/kitchen/press.webp', alt: locale === 'ar' ? 'يد تكبس اللحم على الصاج' : 'A hand pressing beef patties with a metal press' },
    { title: t.feature2Title, text: t.feature2Desc, src: '/images/kitchen/searing.webp', alt: locale === 'ar' ? 'أقراص لحم على الصاج والبخار يتصاعد' : 'Thin patties steaming on a flat griddle' },
    { title: t.feature3Title, text: t.feature3Desc, src: '/images/kitchen/stacking.webp', alt: locale === 'ar' ? 'خبز محمّص مع اللحم والمخلل والصوص' : 'Toasted buns topped with patties, sauce and pickles' },
  ];

  // Arabic has no width axis, so the active word stretches with kashida instead.
  const stretched = locale === 'ar' ? ['نكبــــس', 'نشــــوي', 'نــــرصّ'] : null;

  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(v < 0.34 ? 0 : v < 0.7 ? 1 : 2));

  // How much of the photo is pressed away: from the top, and from the sides. See .press-window.
  const top = useTransform(scrollYProgress, [0.3, 0.42, 0.66, 0.78], ['0%', '22%', '22%', '46%']);
  const sides = useTransform(scrollYProgress, [0.3, 0.42, 0.66, 0.78], ['52%', '26%', '26%', '0%']);
  const wipe2 = useTransform(scrollYProgress, [0.3, 0.42], ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)']);
  const wipe3 = useTransform(scrollYProgress, [0.66, 0.78], ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)']);
  const wipes = [undefined, wipe2, wipe3];

  const heading = (
    <>
      <h2 className="type-flat text-[clamp(1.4rem,7.2vw,3.25rem)] side:text-[clamp(1.5rem,min(4vw,5vh),2.875rem)]">
        {t.title.split(/(?<=\.)\s+/).map((line) => (
          <span key={line} className="block xl:whitespace-nowrap">{line}</span>
        ))}
      </h2>
      <p className="mt-3 max-w-[42ch] text-base leading-relaxed md:text-lg side:mt-4 [@media(max-height:640px)]:hidden">{t.subtitle}</p>
    </>
  );

  return (
    <section id="about" className="bg-crust text-paper-light">
      <div ref={track} className="relative hidden h-[300vh] pin:block">
        <div className="sticky top-0 h-screen overflow-hidden pt-28 supports-[height:100svh]:h-[100svh] side:pt-32">
          <div className="container flex h-full flex-col gap-5 pb-8 md:gap-8 md:pb-12 side:grid side:grid-cols-12 side:grid-rows-[auto_1fr] side:gap-x-10 side:gap-y-6 [@media(max-height:640px)]:pb-6">
            <div className="side:col-span-5">{heading}</div>
            <ol className="order-3 grid grid-cols-[auto_auto_auto] justify-between gap-x-4 side:order-none side:col-span-5 side:row-start-2 side:block side:self-end side:space-y-3">
              {steps.map((step, i) => (
                <li key={step.title} className="contents side:block">
                  <h3
                    className={`row-start-1 font-display text-[clamp(1.5rem,7.4vw,3.25rem)] font-black leading-none side:text-[clamp(2.25rem,min(4.2vw,7vh),3.75rem)] transition-[font-stretch,color] duration-500 ease-out rtl:font-normal ${
                      active === i ? 'text-cheese' : 'text-paper-light/65'
                    }`}
                    style={{ fontStretch: active === i ? '140%' : '60%' }}
                  >
                    {active === i && stretched ? stretched[i] : step.title}
                  </h3>
                  <div className={`col-span-3 col-start-1 row-start-2 grid min-h-[4.5rem] transition-[grid-template-rows,opacity] duration-500 ease-out md:min-h-[5rem] side:min-h-0 ${active === i ? 'grid-rows-[1fr]' : 'opacity-0 side:grid-rows-[0fr]'}`}>
                    <p className="max-w-[40ch] overflow-hidden text-base leading-relaxed md:text-lg">
                      <span className="block pb-2 pt-2">{step.text}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <motion.div className="press-window relative order-2 min-h-0 flex-1 side:order-none side:col-span-7 side:col-start-6 side:row-span-2 side:row-start-1" style={{ '--press-top': top, '--press-sides': sides } as MotionStyle}>
              {steps.map((step, i) => (
                <motion.div key={step.src} className="absolute inset-0" style={wipes[i] ? { clipPath: wipes[i] } : undefined}>
                  <Image src={step.src} alt={step.alt} fill loading="eager" sizes="(max-width: 1023px) 100vw, 58vw" className={`object-cover ${i === 0 ? 'object-[50%_70%] side:object-[0%_70%]' : 'object-bottom'}`} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container py-20 pin:hidden">
        {heading}
        <ol className="mt-10 grid gap-10">
          {steps.map((step, i) => (
            <li key={step.title} className="sm:grid sm:grid-cols-2 sm:items-end sm:gap-8">
              <div className={`relative overflow-hidden rounded-md ${['aspect-[4/5] sm:aspect-[4/3]', 'aspect-[4/3] sm:aspect-[3/2]', 'aspect-[2/1]'][i]}`}>
                <Image src={step.src} alt={step.alt} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover object-[50%_65%]" />
              </div>
              <div>
                <h3 className="mt-5 font-display text-[2.5rem] font-black leading-none text-cheese rtl:font-normal" style={{ fontStretch: ['60%', '105%', '150%'][i] }}>
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[40ch] text-lg leading-relaxed">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
