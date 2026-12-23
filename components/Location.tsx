'use client';

import { useState } from 'react';
import { buttonVariants } from '@/components/ui/button';
import { branches } from '@/lib/branches';
import { useI18n } from '@/lib/i18n-context';

const mapSrc = (query: string, locale: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&hl=${locale}&output=embed`;

export default function Location() {
  const { dict, locale } = useI18n();
  const [selectedId, setSelectedId] = useState(branches[0].id);
  const ar = locale === 'ar';
  const selected = branches.find((b) => b.id === selectedId) ?? branches[0];
  const query = selected.id === 'al-bonayat' ? 'VVMW+5MW Amman, Jordan' : '200 Burger, The Abdali Boulevard, Amman, Jordan';

  return (
    <section id="location" className="bg-crust text-paper-light">
      <div className="grid md:grid-cols-2">
        <div className="py-20 pe-5 ps-[max(clamp(1.25rem,4vw,2.5rem),calc((100vw-1360px)/2+2.5rem))] md:py-28 md:pe-12">
          <h2 className="type-flat text-[min(2.5rem,11vw)] lg:text-[3.5rem]">{dict.ui.location.title}</h2>
          <div className="mt-10 space-y-4">
            {branches.map((branch) => {
              const open = branch.id === selected.id;
              return (
                <div key={branch.id} className={`rounded-lg transition-colors duration-300 ${open ? 'bg-cheese text-crust' : 'bg-paper-light/10'}`}>
                  <h3 className="font-body">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setSelectedId(branch.id)}
                      className="w-full rounded-lg px-6 py-5 text-start text-xl font-bold"
                    >
                      {ar ? branch.name_ar : branch.name_en}
                    </button>
                  </h3>
                  <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <div className="px-6 pb-6 text-lg leading-relaxed">
                        <p>{ar ? branch.address_ar : branch.address_en}</p>
                        <p>{(ar ? branch.hours_ar : branch.hours_en) ?? (ar ? 'اتصل بالفرع لمعرفة الدوام' : 'Call the branch for opening hours')}</p>
                        <div className="mt-5 flex flex-wrap gap-3">
                          <a href={branch.google_maps_url} target="_blank" rel="noopener noreferrer" className={buttonVariants({ className: 'grow' })}>
                            {ar ? 'الاتجاهات' : 'Get directions'}
                          </a>
                          <a href={`tel:+${branch.whatsapp}`} className={buttonVariants({ variant: 'outline', className: 'grow' })}>
                            {ar ? 'اتصل' : 'Call'} <span dir="ltr" className="figures">{branch.phone}</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <iframe
          key={selected.id}
          title={`${dict.name}, ${ar ? selected.name_ar : selected.name_en}`}
          src={mapSrc(query, locale)}
          className="h-[24rem] w-full border-0 bg-paper md:h-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
