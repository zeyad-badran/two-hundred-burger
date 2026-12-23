'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { branches } from '@/lib/branches';
import { useI18n } from '@/lib/i18n-context';

const ease = [0.22, 1, 0.36, 1] as const;

interface MobileMenuProps {
  links: { label: string; href: string }[];
  current: string;
  isDemo: boolean;
  onClose: () => void;
}

/**
 * Full-screen menu below lg. It drops from the header like a press, and the words
 * start tall and narrow, then flatten to full width.
 */
export default function MobileMenu({ links, current, isDemo, onClose }: MobileMenuProps) {
  const { dict, locale } = useI18n();
  const reduced = useReducedMotion();
  const ar = locale === 'ar';

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { clipPath: 'inset(0% 0% 100% 0%)' }}
      animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={reduced ? { opacity: 0 } : { clipPath: 'inset(0% 0% 100% 0%)' }}
      transition={{ duration: reduced ? 0.01 : 0.45, ease }}
      className={`fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-crust text-paper-light lg:hidden ${isDemo ? 'pt-[5.8rem] md:pt-[6.8rem]' : 'pt-16 md:pt-20'}`}
    >
      <div className="flex min-h-full flex-col side:flex-row">
        <nav className="flex flex-1 flex-col justify-center px-5 py-4 short:py-2 md:px-10">
          {links.map((link, i) => {
            const active = link.href.endsWith(`#${current}`);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={onClose}
                aria-current={active ? 'location' : undefined}
                className={`flex flex-1 items-center border-b border-paper-light/15 py-3 transition-colors short:py-1.5 last:border-b-0 hover:text-cheese active:text-cheese md:max-h-28 ${active ? 'text-cheese' : ''}`}
              >
                <motion.span
                  initial={reduced ? false : { opacity: 0, scaleY: 1.5, fontStretch: '60%' }}
                  animate={{ opacity: 1, scaleY: 1, fontStretch: '135%' }}
                  transition={{ duration: 0.5, delay: 0.12 + i * 0.05, ease }}
                  className="type-flat origin-bottom whitespace-nowrap text-[min(2.125rem,9vw)] md:text-[3.25rem] short:!text-[min(1.75rem,8.5vw)]"
                >
                  {link.label}
                </motion.span>
              </a>
            );
          })}
        </nav>

        <motion.div
          initial={reduced ? false : { y: 48, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2, ease }}
          className="relative flex flex-col justify-end overflow-hidden bg-ketchup px-5 pb-6 pt-6 short:pb-4 short:pt-4 md:px-10 md:pb-10 md:pt-10 side:w-[46%] short:md:px-6 short:md:pb-4 short:md:pt-4"
        >
          <Image
            src="/images/hero/smash-burger.webp"
            alt=""
            width={1300}
            height={1090}
            sizes="(max-width: 767px) 55vw, 45vw"
            className="pointer-events-none absolute -end-[12%] top-4 h-auto w-[56%] max-w-[26rem] md:-end-[4%] md:w-[46%] short:min-[540px]:hidden side:hidden"
          />
          <ul className="relative w-[52%] space-y-4 md:space-y-6 short:space-y-1 side:w-full short:min-[540px]:grid short:min-[540px]:w-full short:min-[540px]:grid-cols-2 short:min-[540px]:gap-4 short:min-[540px]:space-y-0">
            {branches.map((b) => {
              const hours = ar ? b.hours_ar : b.hours_en;
              return (
                <li key={b.id}>
                  <p className="text-lg font-bold leading-snug md:text-2xl short:!text-lg">{ar ? b.name_ar : b.name_en}</p>
                  {hours && <p className="leading-snug md:text-lg short:!text-base">{hours}</p>}
                  <a href={`tel:+${b.whatsapp}`} className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap font-bold underline-offset-4 hover:underline md:text-lg short:!text-base">
                    <Phone size={18} aria-hidden="true" />
                    <span dir="ltr" className="figures">{b.phone}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href={dict.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className={buttonVariants({ variant: 'cheese', size: 'xl', className: 'relative mt-5 w-full md:mt-8 short:!mt-3 short:!h-14 short:md:!px-4 short:md:!text-lg' })}
          >
            <WhatsAppIcon />
            {dict.ui.hero.orderWhatsapp}
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
}
