'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { anybody } from '@/lib/fonts';
import Logo from '@/components/Logo';
import { branches } from '@/lib/branches';
import { useI18n } from '@/lib/i18n-context';

export default function Footer() {
  const { dict, locale } = useI18n();
  const mark = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: mark, offset: ['start end', 'end end'] });
  // Closing callback: the number gets pressed flat as the page runs out.
  const scaleY = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1.75, 1]);
  const home = locale === 'ar' ? '/ar' : '/';
  const link = 'inline-block min-w-11 py-2.5 underline-offset-4 hover:underline';

  return (
    <footer className="overflow-hidden bg-crust pt-16 text-paper">
      <div className="container grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:gap-10">
        <div className="col-span-2 md:col-span-1">
          <Logo alt={dict.name} className="h-12 md:h-11 lg:h-14" />
          <p className="mt-6 max-w-[46ch] text-base leading-relaxed">{dict.ui.footer.note}</p>
        </div>
        <ul className="-mt-2.5 font-semibold">
          <li><a className={link} href={`${home}#menu`}>{dict.ui.nav.menu}</a></li>
          <li><a className={link} href={`${home}#about`}>{dict.ui.nav.about}</a></li>
          <li><a className={link} href={`${home}#reviews`}>{dict.ui.nav.reviews}</a></li>
          <li><a className={link} href={`${home}#contact`}>{dict.ui.nav.contact}</a></li>
        </ul>
        {/* Social links: replace with real profile URLs in lib/site-config.ts */}
        <ul className="-mt-2.5 font-semibold">
          <li><a className={link} href={dict.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li><a className={link} href={dict.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
          <li><a className={link} href={dict.social.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a></li>
        </ul>
        <div className="col-span-2 -mt-2.5 grid grid-cols-2 gap-x-6 md:col-span-1 md:block">
          {branches.map((b) => (
            <p key={b.id} className="pb-2">
              <a className={link} href={b.google_maps_url} target="_blank" rel="noopener noreferrer">{locale === 'ar' ? b.name_ar : b.name_en}</a>
              <br />
              <a className={link} href={`tel:+${b.whatsapp}`} dir="ltr">{b.phone}</a>
            </p>
          ))}
        </div>
      </div>
      <p className="container mt-14 text-sm">
        © {new Date().getFullYear()}. {dict.ui.footer.copyright}
      </p>
      <div ref={mark} className="mt-10 overflow-hidden bg-ketchup pt-[7vw]" aria-hidden="true">
        <motion.p
          dir="ltr"
          lang="en"
          style={{ scaleY }}
          className={`${anybody.className} origin-bottom select-none whitespace-nowrap text-center text-[31vw] font-black leading-[0.62] text-crust [font-stretch:150%]`}
        >
          200
        </motion.p>
      </div>
    </footer>
  );
}
