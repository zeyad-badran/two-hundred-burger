'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n-context';
import type { MenuItem } from '@/lib/site-config';

const requests = new Map<string, Promise<MenuItem[]>>();

function loadMenu(locale: string) {
  let request = requests.get(locale);
  if (!request) {
    request = fetch(`/api/menu?locale=${locale}`).then((res) => {
      if (!res.ok) throw new Error('Failed to fetch menu');
      return res.json();
    });
    request.catch(() => requests.delete(locale));
    requests.set(locale, request);
  }
  return request;
}

/** The live menu from the database, or the built-in list while it loads or if it fails. */
export function useMenuItems(): MenuItem[] {
  const { menuItems, locale } = useI18n();
  const [items, setItems] = useState<MenuItem[] | null>(null);

  useEffect(() => {
    let active = true;
    loadMenu(locale)
      .then((data) => active && setItems(data))
      .catch((error) => console.warn('Menu fetch failed, using the built-in menu:', error));
    return () => { active = false; };
  }, [locale]);

  return items ?? menuItems;
}
