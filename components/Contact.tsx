'use client';

import { useRef, useState, type FormEvent } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useI18n } from '@/lib/i18n-context';

// Catering, events, franchise and general questions all go to the same
// WhatsApp number, so they share one section and one form.
export default function Contact() {
  const { dict, locale } = useI18n();
  const t = dict.ui.contact;
  const topics = Object.values(dict.ui.franchise.opportunities);
  const frame = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['-7%', '7%']);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const text = locale === 'ar'
      ? `مرحباً! اسمي ${name}.\nالهاتف: ${phone}\nالرسالة: ${message}`
      : `Hi! My name is ${name}.\nPhone: ${phone}\nMessage: ${message}`;
    window.open(`${dict.whatsappLink}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setSent(true);
  }

  const label = 'mb-1.5 block text-base font-bold';

  return (
    <section id="contact" className="bg-paper-light py-20 text-crust md:py-28">
      <div className="container grid gap-10 lg:grid-cols-12">
        <div ref={frame} className="relative aspect-[4/3] overflow-hidden rounded-bun-sm md:aspect-[2/1] md:rounded-bun lg:col-span-5 lg:aspect-[4/5]">
          <motion.div style={{ y: drift }} className="absolute inset-x-0 -inset-y-[8%]">
          <Image
            src="/images/kitchen/sharing-fries.webp"
            alt={locale === 'ar' ? 'وعاء بطاطا مغطاة بالجبنة واللحم على طاولة خشب' : 'A bowl of fries under cheese and beef on a wooden table'}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
          </motion.div>
        </div>

        <div className="lg:col-span-7 lg:ps-4">
          <h2 className="type-flat text-[min(2.75rem,12vw)] md:text-[4rem]">{dict.ui.franchise.title}</h2>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed">{dict.ui.franchise.subtitle}</p>

          <dl className="mt-8 grid gap-5 sm:grid-cols-3">
            {topics.map((topic) => (
              <div key={topic.title}>
                <dt className="font-bold">{topic.title}</dt>
                <dd className="mt-1 text-base leading-relaxed">{topic.description}</dd>
              </div>
            ))}
          </dl>

          {sent ? (
            <div className="mt-10" role="status">
              <p className="type-flat text-[1.75rem]">{t.thanksTitle.replace('{name}', name)}</p>
              <p className="mt-2 leading-relaxed">
                {locale === 'ar'
                  ? 'رسالتك جاهزة في واتساب. اضغط إرسال هناك لتصلنا.'
                  : 'Your message is ready in WhatsApp. Press send there so it reaches us.'}
              </p>
              <button type="button" onClick={() => setSent(false)} className="mt-3 font-bold underline underline-offset-4">
                {locale === 'ar' ? 'تعديل الرسالة' : 'Edit the message'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={label}>{t.formName}</label>
                <Input id="name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div>
                <label htmlFor="phone" className={label}>{t.formPhone}</label>
                <Input id="phone" type="tel" autoComplete="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="07X XXX XXXX" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className={label}>{t.formMessage}</label>
                <Textarea id="message" required value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t.formMessagePlaceholder} />
              </div>
              <Button type="submit" size="lg" className="w-full sm:w-auto sm:justify-self-start">{t.formSubmit}</Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
