'use client';

import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useCart } from '@/lib/cart-context';
import { useI18n } from '@/lib/i18n-context';
import { Button } from '@/components/ui/button';
import { isCutout, menuImage } from '@/lib/menu-images';

type CartDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { state, removeItem, updateQuantity, subtotal, hideToast } = useCart();
  const { dict, locale } = useI18n();
  const { items, isHydrated } = state;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // The open cart already shows what was added
  useEffect(() => {
    if (isOpen) hideToast();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] touch-none bg-crust/60"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 pointer-events-none">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={dict.ui.cart.title}
              initial={{ opacity: 0, scaleY: 0.8 }}
              animate={{ opacity: 1, scaleY: 1 }}
              exit={{ opacity: 0, scaleY: 0.8 }}
              style={{ originY: 1 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="flex w-full max-w-2xl max-h-[85vh] flex-col bg-char-soft rounded-bun-sm overflow-hidden pointer-events-auto"
            >
            {/* Header */}
            <div className="flex items-center justify-between px-7 pb-4 pt-8">
              <h2 className="type-flat text-[1.9rem] text-cream">{dict.ui.cart.title}</h2>
              <button
                onClick={onClose}
                className="flex h-11 w-11 items-center justify-center rounded-md text-cream hover:bg-char"
                aria-label={locale === 'ar' ? 'إغلاق السلة' : 'Close cart'}
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-6">
              {!isHydrated ? (
                <div className="flex h-full items-center justify-center">
                  <p className="text-cream-muted">{locale === 'en' ? 'Loading cart...' : 'جاري تحميل السلة...'}</p>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center space-y-4">
                  <ShoppingBag className="h-10 w-10 text-cream" aria-hidden="true" />
                  <p className="text-cream-muted">{dict.ui.cart.empty}</p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      onClose();
                      window.location.href = locale === 'ar' ? '/ar#menu' : '/#menu';
                    }}
                  >
                    {dict.ui.checkout.backToMenu}
                  </Button>
                </div>
              ) : (
                <ul className="space-y-6">
                  {items.map((item) => (
                    <li key={`${item.id}-${item.option || 'default'}`} className="flex gap-4">
                      <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-md bg-char">
                        <Image
                          src={menuImage(item.image)}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className={isCutout(menuImage(item.image)) ? 'object-contain p-1.5' : 'object-cover'}
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-body text-base font-bold text-cream line-clamp-2">
                            {item.name} {item.option && <span className="text-cream-muted text-xs block font-sans">{item.option}</span>}
                          </h3>
                          <span className="figures font-bold text-cream whitespace-nowrap">
                            {(parseFloat(item.price) * item.quantity).toFixed(2)} {dict.ui.cart.currency}
                          </span>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-3 rounded-md border border-char-line p-1">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1, item.option)}
                              className="text-cream-muted hover:text-cream transition-colors p-2"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="font-ticket text-sm text-cream min-w-[20px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1, item.option)}
                              className="text-cream-muted hover:text-cream transition-colors p-2"
                              aria-label="Increase quantity"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.id, item.option)}
                            className="text-cream-muted hover:text-ember transition-colors p-1"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {isHydrated && items.length > 0 && (
              <div className="bg-char px-7 py-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-bold text-cream">{dict.ui.cart.subtotal}</span>
                  <span className="figures text-xl font-bold text-cream">
                    {subtotal.toFixed(2)} {dict.ui.cart.currency}
                  </span>
                </div>
                {/* Phase 2: Checkout Button enabled */}
                <Link href={locale === 'ar' ? '/ar/checkout' : '/checkout'} onClick={onClose} className="block w-full">
                  <Button variant="primary" size="lg" className="w-full">
                    {dict.ui.cart.checkout}
                  </Button>
                </Link>
              </div>
            )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
