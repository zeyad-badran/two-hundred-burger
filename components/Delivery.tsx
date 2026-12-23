'use client';

import { useState } from 'react';
import { branches } from '@/lib/branches';
import { calculateDeliveryFee } from '@/lib/delivery/fees';
import { useI18n } from '@/lib/i18n-context';

const MAX_KM = 12;

/** Uses the same fee function as checkout, so the two can never disagree. */
export default function Delivery() {
  const { dict } = useI18n();
  const t = dict.ui.delivery;
  const [km, setKm] = useState(4);
  const rules = branches[0];
  const inRange = km <= rules.delivery_radius_km;
  const fee = calculateDeliveryFee(km, 0, rules);

  return (
    <section id="delivery" className="bg-paper py-20 text-crust md:py-28">
      <div className="container grid gap-10 md:grid-cols-12 md:items-end">
        <h2 className="type-flat text-[min(2.5rem,11vw)] md:col-span-12 md:text-[3.5rem] lg:text-[4rem]">{t.title}</h2>
        <div className="md:col-span-7">
          <label htmlFor="delivery-km" className="flex items-baseline justify-between gap-4 text-lg font-bold">
            {t.label}
            <span className="figures whitespace-nowrap">{km} {t.km}</span>
          </label>
          <input
            id="delivery-km"
            type="range"
            min={1}
            max={MAX_KM}
            step={1}
            value={km}
            onChange={(e) => setKm(Number(e.target.value))}
            aria-valuetext={`${km} ${t.km}`}
            className="km-slider mt-3 w-full"
            style={{ '--fill': `${((km - 1) / (MAX_KM - 1)) * 100}%` } as React.CSSProperties}
          />
          <p className="mt-6 max-w-[58ch] leading-relaxed">{t.note}</p>
        </div>

        <div className="md:col-span-5 md:ps-8" aria-live="polite">
          {inRange ? (
            <>
              <p className="text-lg font-bold">{t.fee}</p>
              <p className="figures mt-1 flex flex-wrap items-baseline gap-x-3">
                {/* The figure gets wider the further you are */}
                <span
                  className="font-display text-[5.5rem] font-black text-ketchup leading-none transition-[font-stretch] duration-300 ease-out lg:text-[7.5rem] rtl:font-normal"
                  style={{ fontStretch: `${55 + km * 6}%` }}
                >
                  {fee.toFixed(2)}
                </span>
                <span className="text-lg font-bold">{dict.ui.menu.currency}</span>
              </p>
            </>
          ) : (
            <p className="type-flat text-[1.75rem] md:text-[2.25rem]">{t.tooFar.replace('{km}', String(rules.delivery_radius_km))}</p>
          )}
        </div>
      </div>
    </section>
  );
}
