export type Branch = {
  id: string;
  name_en: string;
  name_ar: string;
  address_en: string;
  address_ar: string;
  phone: string;
  whatsapp: string;
  google_maps_url: string;
  
  // Delivery Rules (DEMO VALUES REQUIRING OWNER CONFIRMATION)
  latitude: number;
  longitude: number;
  delivery_radius_km: number;
  base_delivery_fee: number;
  included_distance_km: number;
  fee_per_extra_km: number;
  minimum_delivery_fee: number;
  
  // Shown on the site. Leave out until the owner confirms them.
  hours_en?: string;
  hours_ar?: string;

  is_active: boolean;
};

// Names, addresses and phone numbers come from the restaurant's Google listing
// (Al-Bonayat) and The Abdali directory (Abdali Boulevard).
export const branches: Branch[] = [
  {
    id: 'al-bonayat',
    name_en: 'Al-Bonayat',
    name_ar: 'البنيات',
    address_en: 'Al-Bonayat St., Amman, Jordan',
    address_ar: 'شارع البنيات، عمّان، الأردن',
    phone: '07 9755 5693',
    whatsapp: '962797555693',
    google_maps_url: 'https://www.google.com/maps/search/?api=1&query=Two+hundred+Burger+VVMW%2B5MW+Amman',
    hours_en: '11 AM to 2 AM',
    hours_ar: '11 صباحاً حتى 2 ليلاً',

    // Decoded from the plus code VVMW+5MW.
    latitude: 31.8829,
    longitude: 35.8966,
    // DEMO VALUES REQUIRING OWNER CONFIRMATION
    delivery_radius_km: 10,
    base_delivery_fee: 1.00,
    included_distance_km: 2,
    fee_per_extra_km: 0.25,
    minimum_delivery_fee: 1.00,

    is_active: true,
  },
  {
    id: 'abdali-main',
    name_en: 'Abdali Boulevard',
    name_ar: 'بوليفارد العبدلي',
    address_en: 'The Abdali Boulevard, Amman, Jordan',
    address_ar: 'بوليفارد العبدلي، عمّان، الأردن',
    phone: '07 9044 4939',
    whatsapp: '962790444939',
    google_maps_url: 'https://www.google.com/maps/search/?api=1&query=200+Burger+The+Abdali+Boulevard+Amman',
    
    // DEMO VALUES REQUIRING OWNER CONFIRMATION
    latitude: 31.9632,
    longitude: 35.9016,
    delivery_radius_km: 10,
    base_delivery_fee: 1.00,
    included_distance_km: 2,
    fee_per_extra_km: 0.25,
    minimum_delivery_fee: 1.00,
    
    is_active: true,
  },
];
