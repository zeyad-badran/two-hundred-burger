'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import CartDrawer from '@/components/CartDrawer';
import { useI18n } from '@/lib/i18n-context';
import CartAddedToast from '@/components/cart/CartAddedToast';
import Logo from '@/components/Logo';
import MobileMenu from '@/components/MobileMenu';
import { alexandria } from '@/lib/fonts';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [current, setCurrent] = useState('');
  const reduced = useReducedMotion();
  const { itemCount, state: { isHydrated } } = useCart();
  const { locale, dict } = useI18n();
  const pathname = usePathname() || '/';

  const home = locale === 'ar' ? '/ar' : '/';
  const switchLangUrl = locale === 'en'
    ? `/ar${pathname === '/' ? '' : pathname}`
    : pathname.replace(/^\/ar/, '') || '/';
  const count = isHydrated ? itemCount : 0;
  const isDemo = process.env.NEXT_PUBLIC_SITE_MODE === 'demo';

  const links = [
    { label: dict.ui.nav.menu, href: `${home}#menu` },
    { label: dict.ui.nav.about, href: `${home}#about` },
    { label: dict.ui.nav.reviews, href: `${home}#reviews` },
    { label: dict.ui.nav.location, href: `${home}#location` },
    { label: dict.ui.nav.contact, href: `${home}#contact` },
  ];

  // Marks the last linked section to reach the upper third of the screen. In the hero nothing is marked.
  useEffect(() => {
    const sections = ['menu', 'about', 'reviews', 'location', 'contact']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const mark = () => {
      const line = window.innerHeight * 0.35;
      setCurrent(sections.filter((el) => el.getBoundingClientRect().top <= line).pop()?.id ?? '');
    };
    mark();
    window.addEventListener('scroll', mark, { passive: true });
    window.addEventListener('resize', mark);
    return () => {
      window.removeEventListener('scroll', mark);
      window.removeEventListener('resize', mark);
    };
  }, [pathname]);

  // The page behind stays still while the menu or the cart is open
  useEffect(() => {
    document.documentElement.style.overflow = open || isCartOpen ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [open, isCartOpen]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    // The menu only exists below lg, so widening the window closes it and frees the scroll
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-crust text-paper-light">
        {isDemo && (
          <p className="border-b border-paper-light/20 px-4 py-1.5 text-center text-xs">
            {locale === 'en' ? 'Demo mode: orders and payments are simulated.' : 'الوضع التجريبي: الطلبات والمدفوعات وهمية.'}
          </p>
        )}
        {/* On computers the bar lines up with the outer letters of the hero word */}
        <div className="container flex h-16 items-center justify-between gap-2 sm:gap-6 md:h-20 lg:grid lg:h-[5.5rem] lg:max-w-none lg:gap-4 xl:gap-6 lg:grid-cols-[1fr_auto_1fr] lg:px-[5.4vw]">
          <a href={home} className="flex h-full shrink-0 items-center lg:justify-self-start">
            <Logo alt={dict.name} priority className="max-[359px]:h-7 md:h-11 xl:h-[3.25rem] min-[1600px]:h-[3.75rem]" />
          </a>

          <nav className="hidden h-full lg:flex">
            {links.map((link) => {
              const active = link.href.endsWith(`#${current}`);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'location' : undefined}
                  className={`relative flex items-center whitespace-nowrap px-2.5 text-base font-bold transition-colors duration-200 hover:text-cheese xl:px-3.5 xl:text-lg min-[1440px]:px-5 min-[1800px]:px-7 min-[1800px]:text-xl ${active ? 'text-cheese' : ''}`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-mark"
                      aria-hidden="true"
                      className="absolute inset-x-2.5 bottom-0 h-1.5 bg-cheese xl:inset-x-3.5 min-[1440px]:inset-x-5 min-[1800px]:inset-x-7"
                      transition={reduced ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 md:gap-3 lg:justify-self-end min-[1440px]:gap-5">
            <a
              href={switchLangUrl}
              hrefLang={locale === 'en' ? 'ar' : 'en'}
              lang={locale === 'en' ? 'ar' : 'en'}
              className={`${locale === 'en' ? alexandria.className : ''} flex h-11 items-center px-1.5 text-[0.9375rem] font-semibold transition-colors hover:text-cheese sm:px-2 lg:text-base lg:font-bold xl:text-lg`}
            >
              {locale === 'en' ? 'العربية' : 'English'}
            </a>
            <button
              type="button"
              aria-label={`${dict.ui.cart.title} (${count})`}
              onClick={() => setIsCartOpen(true)}
              className="flex h-12 items-center gap-1.5 rounded-md bg-cheese px-3 sm:gap-2 sm:px-5 text-crust transition-colors hover:bg-paper-light xl:h-14 xl:gap-3 xl:px-6"
            >
              <ShoppingBag size={22} aria-hidden="true" />
              <span className="hidden text-lg font-bold xl:inline">{locale === 'en' ? 'Cart' : 'السلة'}</span>
              {/* Re-keying replays the press each time the count changes */}
              <span key={count} className={`figures min-w-[1ch] text-base font-bold xl:text-lg ${count > 0 ? 'press-once' : ''}`}>
                {count}
              </span>
            </button>
            <button
              type="button"
              aria-label={locale === 'en' ? 'Menu' : 'القائمة'}
              aria-expanded={open}
              className="flex h-11 w-11 items-center justify-center lg:hidden"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && <MobileMenu links={links} current={current} isDemo={isDemo} onClose={() => setOpen(false)} />}
      </AnimatePresence>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <CartAddedToast onOpenCart={() => setIsCartOpen(true)} />
    </>
  );
}
