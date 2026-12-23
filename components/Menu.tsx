'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { Search, X, Plus, Check } from 'lucide-react';
import { type MenuItem } from '@/lib/site-config';
import { useCart } from '@/lib/cart-context';
import { useI18n } from '@/lib/i18n-context';
import { useMenuItems } from '@/lib/use-menu-items';
import { useWaiting } from '@/lib/use-waiting';
import { FALLBACK_MENU_IMAGE, isCutout, menuImage } from '@/lib/menu-images';

const CATEGORIES = ['burgers', 'sides', 'drinks'] as const;

// Two matched surfaces: black with a cheddar button, toasted bun with a red one.
// Wide blocks are always black; wide and narrow alternate 7/5, 5/7.
const BLOCKS = [
  { field: 'bg-crust text-paper-light', button: 'bg-cheese text-crust hover:bg-paper-light', lamp: true, wide: true },
  { field: 'bg-paper text-crust', button: 'bg-ketchup text-paper-light hover:bg-crust', lamp: false, wide: false },
  { field: 'bg-paper text-crust', button: 'bg-ketchup text-paper-light hover:bg-crust', lamp: false, wide: false },
  { field: 'bg-crust text-paper-light', button: 'bg-cheese text-crust hover:bg-paper-light', lamp: true, wide: true },
  { field: 'bg-crust text-paper-light', button: 'bg-cheese text-crust hover:bg-paper-light', lamp: true, wide: true },
  { field: 'bg-paper text-crust', button: 'bg-ketchup text-paper-light hover:bg-crust', lamp: false, wide: false },
];

function MenuBlock({ item, index, alone }: { item: MenuItem; index: number; alone: boolean }) {
  const { dict } = useI18n();
  const { addItem } = useCart();
  const { ref, waiting } = useWaiting<HTMLElement>(0.2);
  const [added, setAdded] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [option, setOption] = useState(item.options?.[0] ?? '');

  const block = BLOCKS[index % BLOCKS.length];
  const wide = block.wide || alone;
  const src = imgError ? FALLBACK_MENU_IMAGE : menuImage(item.image);
  const cutout = isCutout(src);

  useEffect(() => {
    if (!justAdded) return;
    const timer = setTimeout(() => setJustAdded(false), 1500);
    return () => clearTimeout(timer);
  }, [justAdded, added]);

  const handleAdd = () => {
    addItem({ id: item.id, name: item.name, price: item.price, image: src, option: option || undefined });
    setAdded((n) => n + 1);
    setJustAdded(true);
  };

  return (
    <article
      ref={ref}
      data-waiting={waiting}
      className={`menu-slot ${
        alone ? 'md:col-span-12' : wide ? 'md:col-span-6 xl:col-span-7' : 'md:col-span-6 xl:col-span-5'
      }`}
    >
      <div className={`menu-block relative flex h-full flex-col ${block.field} ${block.lamp ? 'lamp' : ''} ${wide ? 'xl:flex-row xl:items-stretch' : ''}`}>
      <div className={`menu-food relative shrink-0 ${wide ? 'h-56 md:h-64 xl:h-auto xl:min-h-[25rem] xl:w-[54%]' : 'h-56 md:h-64 xl:h-72'}`}>
        <Image
          key={added}
          src={src}
          alt={item.image_alt || item.name}
          fill
          sizes={wide ? '(max-width: 768px) 100vw, 480px' : '(max-width: 768px) 100vw, 420px'}
          className={`${
            cutout
              ? `object-contain ${wide ? 'p-5 pt-7 md:pt-9 xl:p-8 xl:pe-2' : 'p-5 pt-7 md:pt-9'}`
              : 'object-cover'
          } ${added ? 'press-once' : ''}`}
          onError={() => setImgError(true)}
        />
      </div>

      <div className={`flex flex-1 flex-col p-6 pt-2 xl:p-8 ${wide ? 'xl:justify-end xl:pt-10' : 'xl:pt-2'}`}>
        <h3 className={`type-flat ${wide ? 'text-[1.7rem] xl:text-[2.4rem]' : 'text-[1.7rem] xl:text-[1.9rem]'}`}>{item.name}</h3>
        <p className="mt-3 max-w-[44ch] text-base leading-relaxed">{item.description}</p>

        {item.options && item.options.length > 0 && (
          <fieldset className="mt-4 flex flex-wrap gap-2">
            <legend className="sr-only">{item.name}</legend>
            {item.options.map((opt) => (
              <label
                key={opt}
                className="cursor-pointer rounded-md border-2 border-current px-3.5 py-2 text-base font-semibold has-[:checked]:border-crust has-[:checked]:bg-crust has-[:checked]:text-paper-light has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2"
              >
                <input
                  type="radio"
                  name={`option-${item.id}`}
                  value={opt}
                  checked={option === opt}
                  onChange={() => setOption(opt)}
                  className="sr-only"
                />
                {opt}
              </label>
            ))}
          </fieldset>
        )}

        <div className={`mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 md:mt-auto md:pt-6 ${wide ? 'xl:mt-0' : ''}`}>
          <p className="figures flex items-baseline gap-1.5">
            <span className="type-tall text-[2.75rem]">{Number(item.price).toFixed(2)}</span>
            <span className="text-sm font-semibold">{dict.ui.menu.currency}</span>
          </p>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`${dict.ui.menu.addToCart}: ${item.name}`}
            className={`inline-flex h-16 grow items-center justify-center gap-2 whitespace-nowrap rounded-md px-4 text-lg xl:px-6 font-bold transition-[background-color,color,transform] active:scale-y-90 ${block.button}`}
          >
            {justAdded ? <Check size={22} aria-hidden="true" /> : <Plus size={22} aria-hidden="true" />}
            {justAdded ? dict.ui.menu.added : dict.ui.menu.addToCart}
          </button>
        </div>
      </div>
      </div>
    </article>
  );
}

export default function MenuSection() {
  const { dict, locale } = useI18n();
  const menuItems = useMenuItems();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rank = (item: MenuItem) => CATEGORIES.indexOf(item.category);
    return menuItems

      .filter((item) => category === 'all' || item.category === category)
      .filter((item) => !q || `${item.name} ${item.description ?? ''}`.toLowerCase().includes(q))
      .sort((a, b) => rank(a) - rank(b) || Number(!!b.featured) - Number(!!a.featured));
  }, [menuItems, category, query]);

  const filters = [
    { id: 'all', label: locale === 'en' ? 'Everything' : 'الكل' },
    ...CATEGORIES.map((c) => ({ id: c as string, label: dict.ui.categories[c] })),
  ];

  return (
    <section id="menu" className="bg-paper-light pb-24 pt-16 text-crust md:pb-32 md:pt-24">
      <div className="container">
        <div className="grid gap-5 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-12">
          <h2 className="type-flat text-[min(2.75rem,12vw)] md:text-[3.25rem] lg:text-[4.5rem]">{dict.ui.menu.title}</h2>
          <p className="max-w-[44ch] text-lg leading-relaxed md:pb-2">{dict.ui.menu.subtitle}</p>
        </div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={category === f.id}
                onClick={() => setCategory(f.id)}
                className={`h-12 grow whitespace-nowrap rounded-md px-3 text-base font-bold max-[379px]:px-2 max-[379px]:text-[0.9375rem] max-sm:rtl:px-1.5 max-sm:rtl:text-[0.9375rem] sm:grow-0 sm:px-5 transition-colors ${
                  category === f.id ? 'bg-crust text-paper-light' : 'bg-paper hover:bg-cheese'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-56 lg:w-72">
            <Search className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2" size={18} aria-hidden="true" />
            <input
              type="text"
              aria-label={locale === 'en' ? 'Search the menu' : 'ابحث في القائمة'}
              placeholder={locale === 'en' ? 'Search the menu' : 'ابحث في القائمة'}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-12 w-full rounded-md bg-paper pe-11 ps-11 text-base text-crust placeholder:text-crust/75"
            />
            {query && (
              <button
                type="button"
                aria-label={locale === 'en' ? 'Clear search' : 'مسح البحث'}
                onClick={() => setQuery('')}
                className="absolute end-0 top-0 flex h-12 w-12 items-center justify-center"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {items.length === 0 ? (
          <div className="mt-14 text-lg">
            <p>{locale === 'en' ? 'Nothing on the menu matches that.' : 'لا يوجد صنف مطابق في القائمة.'}</p>
            <button
              type="button"
              onClick={() => { setQuery(''); setCategory('all'); }}
              className="mt-2 font-bold underline underline-offset-4"
            >
              {locale === 'en' ? 'Show the whole menu' : 'اعرض القائمة كاملة'}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-12 md:gap-5">
            {items.map((item, i) => (
              <MenuBlock key={item.id} item={item} index={i} alone={i === items.length - 1 && i % 2 === 0} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
