/**
 * =============================================================
 *  TWO HUNDRED BURGER — SITE CONFIG
 * =============================================================
 * This file is the SINGLE PLACE to edit:
 *   - Restaurant name, phone number, WhatsApp number
 *   - Opening hours
 *   - Location / map
 *   - Menu items, descriptions, prices (JOD)
 *   - Image file paths
 *
 * You do NOT need to touch any component file to update content —
 * just edit the values below and the whole site updates.
 * =============================================================
 */

export const siteConfigEn = {
  name: 'Two Hundred Burger',
  shortName: '200 Burger',
  tagline: 'Crafted Burgers. Bold Flavor. Made Fresh.',
  description:
    'Demo website concept built as a proposal. Serving premium smash burgers, crispy chicken, and loaded fries in Amman, Jordan. Not the official website.',
  url: process.env.NEXT_PUBLIC_APP_URL || 'https://two-hundred-burger.vercel.app',
  locale: 'en_US',

  // === CONTACT — change these to the real numbers ===
  phoneDisplay: '07 9755 5693',
  phoneHref: 'tel:+962797555693',
  whatsappNumber: '962790444939',
  get whatsappLink() {
    return `https://wa.me/${this.whatsappNumber}`;
  },

  // === LOCATION — replace with the real address + map embed ===
  address: {
    line1: 'Al-Bonayat St.',
    line2: 'Amman, Jordan',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Two+hundred+Burger+VVMW%2B5MW+Amman',
  },

  // Google listing: update these two numbers now and then.
  google: { rating: 4.6, count: 139, priceRange: 'JOD 5 to 10' },

  social: {
    instagram: 'https://instagram.com/', // (Pending Owner Setup)
    facebook: 'https://facebook.com/', // (Pending Owner Setup)
    tiktok: 'https://tiktok.com/', // (Pending Owner Setup)
  },
  
  // Dictionary for component UI strings
  ui: {
    hero: {
      viewMenu: 'See the menu',
      orderWhatsapp: 'Order on WhatsApp',
      heading: 'Smashed to order in Amman',
      subheading: 'to order in Amman',
      intro: 'Fresh beef, pressed flat on a 400°F griddle until the edges go crisp. Tucked into buttered brioche.',
      pressLabel: 'Press the burger',
    },
    offers: {
      title: 'Featured Offers',
      subtitle: 'Hand-picked for you',
    },
    menu: {
      eyebrow: 'The Menu',
      title: 'Pick your smash',
      subtitle: 'Prices are in Jordanian dinar. Want a different patty, extra sauce or a double? Just ask.',
      addToCart: 'Add to cart',
      added: 'Added to cart',
      addedToCart: 'added to your cart',
      viewCart: 'View Cart',
      quantity: '— quantity:',
      closeNotification: 'Close notification',
      currency: 'JOD',
    },
    cart: {
      title: 'Your Order',
      empty: 'Your cart is empty',
      emptyDesc: 'Add items from the menu before continuing to checkout.',
      subtotal: 'Subtotal',
      checkout: 'Checkout',
      currency: 'JOD',
    },
    categories: {
      burgers: 'Burgers',
      sides: 'Sides',
      drinks: 'Drinks',
    },
    tags: {
      'Popular': 'Popular',
      'Best Seller': 'Best Seller',
      'Crispy': 'Crispy',
    },
    about: {
      eyebrow: 'Quality Commitment',
      title: 'It starts round. It leaves flat.',
      subtitle: 'Pressing the beef thin gives it more edge, and the edge is the best part.',
      feature1Title: 'Press',
      feature1Desc: 'A ball of fresh ground beef goes under the press the moment you order.',
      feature2Title: 'Sear',
      feature2Desc: 'Thin patties on a 400°F griddle. The edges turn crisp, the middle stays juicy.',
      feature3Title: 'Stack',
      feature3Desc: 'Brioche toasted in butter, then cheese, pickles and house sauce.',
    },
    delivery: {
      title: 'What will delivery cost?',
      label: 'Your distance from the branch',
      fee: 'Delivery fee',
      tooFar: 'That is outside the {km} km delivery area. Order for pickup instead.',
      note: 'Sample rates until the restaurant confirms them. Checkout works out the exact distance from your map pin.',
      km: 'km',
    },
    location: {
      eyebrow: 'Find Us',
      title: 'Two branches in Amman',
    },
    franchise: {
      title: 'Feeding a crowd?',
      subtitle: 'Tell us how many people and when. We will reply with a price.',
      button: 'Contact Us',
      opportunities: {
        catering: {
          title: 'Catering',
          description: 'Burger platters and bulk orders for offices, meetings, and private gatherings.',
        },
        events: {
          title: 'Events',
          description: 'On-site or pop-up service for weddings, birthdays, and corporate events.',
        },
        franchise: {
          title: 'Franchise Inquiries',
          description: 'Interested in bringing Two Hundred Burger to your city? Let’s talk.',
        },
      }
    },
    nav: {
      quickLinks: 'Quick Links',
      menu: 'Menu',
      about: 'How we cook',
      reviews: 'Reviews',
      location: 'Locations',
      contact: 'Contact',
    },
    reviews: {
      eyebrow: 'Customer Reviews',
      title: 'Rated by 139 people on Google',
      perPerson: 'Most people spend JOD 5 to 10 each.',
      readOnGoogle: 'Read the Google reviews',
    },
    footer: {
      note: 'Note: Demo website concept built as a proposal. Brand assets and official details to be confirmed with owner. Not the official website.',
      copyright: 'Prototype website concept.',
    },
    checkout: {
      title: 'Checkout',
      backToMenu: 'Return to Menu',
      deliveryInfo: 'Delivery Information',
      fullName: 'Full Name',
      phone: 'Phone Number',
      phonePlaceholder: '079 123 4567',
      address: 'Delivery Address',
      addressPlaceholder: 'Street, Building, Apartment',
      pickupBranch: 'Select Pickup Branch',
      notes: 'Order Notes',
      notesPlaceholder: 'No onions, extra sauce on the side...',
      paymentMethod: 'Payment Method',
      payCardDemo: 'Pay by Card (Demo)',
      cashOnDelivery: 'Cash on Delivery',
      orderSummary: 'Order Summary',
      subtotal: 'Subtotal',
      deliveryFee: 'Delivery Fee',
      total: 'Total',
      placeOrder: 'Place Order',
      processing: 'Processing...',
      distanceFromBranch: 'Distance from branch',
      deliveryRadius: 'Delivery radius',
      deliveryAvailable: 'Delivery is available to this location.',
      outsideRadius: 'Sorry, this location is outside the selected branch’s delivery area. Move the map pin, choose another branch, or select pickup.',
    },
    paymentResult: {
      successTitle: 'Order Received!',
      successDesc: 'Restaurant notification is prepared (manual mode).',
      failureTitle: 'Payment Failed',
      failureDesc: 'There was an issue processing your mock payment.',
      whatsappReady: 'Restaurant notification is ready to send manually.',
      sendWhatsapp: 'Send WhatsApp to Restaurant',
      tryAgain: 'Try Again',
      returnHome: 'Return to Home',
    },
    contact: {
      eyebrow: 'Get in Touch',
      title: 'Questions, catering, or feedback?',
      subtitle: 'Send us a message and we\'ll get back to you shortly — or skip the form and message us directly on WhatsApp for a faster reply.',
      whatsappBtn: 'Message on WhatsApp',
      formName: 'Name',
      formNamePlaceholder: 'Your name',
      formPhone: 'Phone',
      formMessage: 'Message',
      formMessagePlaceholder: 'Tell us what you need...',
      formSubmit: 'Open in WhatsApp',
      thanksTitle: 'Thanks, {name}!',
      thanksDesc: 'This is a demo form — in the live site, your message would be sent to the restaurant now.',
    }
  }
};

// === MENU ITEMS ===
// To add/remove/edit a menu item, just edit this array.
// `image` paths point to /public/images/ — see README.md for the
// list of images and where they come from.
export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string; // in JOD, e.g. "4.50"
  image: string;
  image_alt?: string;
  category: 'burgers' | 'sides' | 'drinks';
  featured?: boolean;
  tags?: string[];
  options?: string[];
};

export const menuItemsEn: MenuItem[] = [
  {
    id: 'classic-burger',
    name: 'Classic Smash Burger',
    description: 'Premium beef patty smashed to perfection, melted cheddar, crisp lettuce, fresh tomato, and our signature house sauce on a toasted brioche bun.',
    price: '4.50', 
    image: '/images/menu/classic-burger.webp', 
    category: 'burgers',
    tags: ['Popular'],
  },
  {
    id: 'double-smash',
    name: 'Double Smash Burger',
    description: 'Two smashed premium beef patties, double melted cheddar, caramelized onions, and our secret smash sauce for the ultimate bold flavor.',
    price: '6.00',
    image: '/images/menu/double-smash.webp',
    category: 'burgers',
    featured: true,
    tags: ['Best Seller'],
  },
  {
    id: 'crispy-chicken',
    name: 'Crispy Chicken Burger',
    description: 'Golden buttermilk-fried chicken thigh, zesty pickles, and spicy mayo served in a soft, buttery toasted bun.',
    price: '5.00',
    image: '/images/menu/crispy-chicken.webp',
    category: 'burgers',
    tags: ['Crispy'],
  },
  {
    id: 'loaded-fries',
    name: 'Loaded Fries',
    description: 'Crispy hand-cut fries smothered in melted cheddar cheese, signature smash sauce, and savory beef bits.',
    price: '3.25',
    image: '/images/menu/loaded-fries.webp',
    category: 'sides',
  },
  {
    id: 'chicken-wings',
    name: 'Chicken Wings',
    description: '6-piece tender chicken wings tossed in your choice of our house glaze, served with a creamy dipping sauce.',
    price: '4.00',
    image: '/images/menu/wings.webp',
    category: 'sides',
  },
  {
    id: 'soft-drinks',
    name: 'Soft Drinks',
    description: 'Pepsi, 7Up or Mirinda. Ice cold, 330ml.',
    price: '1.00',
    image: '/images/menu/soft-drinks.webp',
    category: 'drinks',
    options: ['Pepsi', '7Up', 'Mirinda'],
  },
];


// ============================================================================
// ARABIC TRANSLATIONS (RTL)
// ============================================================================

export const siteConfigAr = {
  name: 'Two Hundred Burger',
  shortName: '200 Burger',
  tagline: 'برغر محضّر بعناية. نكهة قوية. طازج كل يوم.',
  description:
    'نسخة تجريبية. نقدم برغر سماش فاخر، دجاج مقرمش، وبطاطا طازجة في عمّان، الأردن. ليس الموقع الرسمي.',
  url: process.env.NEXT_PUBLIC_APP_URL || 'https://two-hundred-burger.vercel.app',
  locale: 'ar_JO',

  phoneDisplay: '07 9755 5693',
  phoneHref: 'tel:+962797555693',
  whatsappNumber: '962790444939',
  get whatsappLink() {
    return `https://wa.me/${this.whatsappNumber}`;
  },

  address: {
    line1: 'شارع البنيات',
    line2: 'عمّان، الأردن',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Two+hundred+Burger+VVMW%2B5MW+Amman',
  },

  google: { rating: 4.6, count: 139, priceRange: '5 إلى 10 د.أ' },

  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    tiktok: 'https://tiktok.com/',
  },

  // Dictionary for component UI strings
  ui: {
    hero: {
      viewMenu: 'تصفح القائمة',
      orderWhatsapp: 'اطلب عبر واتساب',
      heading: 'سماش على طلبك في عمّان',
      subheading: 'على طلبك في عمّان',
      intro: 'لحم بقري طازج، يُكبس على صاج ساخن جداً حتى تتقرمش أطرافه، داخل خبز بريوش محمّص بالزبدة.',
      pressLabel: 'اكبس البرغر',
    },
    offers: {
      title: 'عروض مميزة',
      subtitle: 'اخترناها خصيصاً لك',
    },
    menu: {
      eyebrow: 'القائمة',
      title: 'اختر السماش',
      subtitle: 'الأسعار بالدينار الأردني (د.أ). يمكنك تبديل اللحمة، إضافة صوص، أو طلب دبل — فقط اطلب.',
      addToCart: 'أضف للسلة',
      added: 'تمت الإضافة',
      addedToCart: 'تمت الإضافة إلى سلة الطلب',
      viewCart: 'عرض السلة',
      quantity: '— الكمية:',
      closeNotification: 'إغلاق الإشعار',
      currency: 'د.أ',
    },
    cart: {
      title: 'طلبك',
      empty: 'سلة الطلب فارغة',
      emptyDesc: 'أضف أصنافاً من القائمة قبل المتابعة إلى إتمام الطلب.',
      subtotal: 'المجموع',
      checkout: 'إتمام الطلب',
      currency: 'د.أ',
    },
    categories: {
      burgers: 'البرغر',
      sides: 'أطباق جانبية',
      drinks: 'المشروبات',
    },
    tags: {
      'Popular': 'شائع',
      'Best Seller': 'الأكثر مبيعاً',
      'Crispy': 'مقرمش',
    },
    about: {
      eyebrow: 'التزامنا بالجودة',
      title: 'يدخل كرة، ويطلع سماش.',
      subtitle: 'كبس اللحم رقيقاً يعطيه أطرافاً أكثر، والأطراف هي ألذ ما فيه.',
      feature1Title: 'نكبس',
      feature1Desc: 'كرة لحم مفروم طازج تدخل تحت المكبس لحظة ما تطلب.',
      feature2Title: 'نشوي',
      feature2Desc: 'أقراص رقيقة على صاج ساخن جداً. الأطراف تتقرمش والوسط يبقى طرياً.',
      feature3Title: 'نرصّ',
      feature3Desc: 'بريوش محمّص بالزبدة، ثم الجبنة والمخلل وصوص المطعم.',
    },
    delivery: {
      title: 'كم أجرة التوصيل؟',
      label: 'المسافة بينك وبين الفرع',
      fee: 'أجرة التوصيل',
      tooFar: 'هذا خارج نطاق التوصيل ({km} كم). اطلب واستلم من الفرع.',
      note: 'أسعار تجريبية حتى يؤكدها المطعم. عند إتمام الطلب نحسب المسافة الدقيقة من موقعك على الخريطة.',
      km: 'كم',
    },
    location: {
      eyebrow: 'موقعنا',
      title: 'فرعان في عمّان',
    },
    franchise: {
      title: 'عندك جَمعة؟',
      subtitle: 'أخبرنا بعدد الأشخاص والموعد، ونرد عليك بالسعر.',
      button: 'اتصل بنا',
      opportunities: {
        catering: {
          title: 'الطلبات الخارجية',
          description: 'أطباق برغر وطلبات كبيرة للمكاتب، الاجتماعات، والتجمعات الخاصة.',
        },
        events: {
          title: 'الفعاليات',
          description: 'خدمة في الموقع أو أكشاك مؤقتة لحفلات الزفاف، أعياد الميلاد، ومناسبات الشركات.',
        },
        franchise: {
          title: 'استفسارات الامتياز',
          description: 'مهتم بفتح فرع 200 برغر في مدينتك؟ لنتحدث.',
        },
      }
    },
    nav: {
      quickLinks: 'روابط سريعة',
      menu: 'القائمة',
      about: 'كيف نطبخ',
      reviews: 'التقييمات',
      location: 'فروعنا',
      contact: 'اتصل بنا',
    },
    reviews: {
      eyebrow: 'التقييمات',
      title: 'تقييم 139 شخصاً على جوجل',
      perPerson: 'أغلب الزبائن يدفعون 5 إلى 10 د.أ للشخص.',
      readOnGoogle: 'اقرأ التقييمات على جوجل',
    },
    footer: {
      note: 'ملاحظة: هذه نسخة تجريبية مصممة كنموذج. العلامة التجارية والتفاصيل الرسمية قيد التأكيد مع المالك. ليس الموقع الرسمي.',
      copyright: 'نموذج تجريبي للموقع.',
    },
    checkout: {
      title: 'إتمام الطلب',
      backToMenu: 'العودة إلى القائمة',
      deliveryInfo: 'معلومات التوصيل',
      fullName: 'الاسم الكامل',
      phone: 'رقم الهاتف',
      phonePlaceholder: '079 123 4567',
      address: 'العنوان بالتفصيل',
      addressPlaceholder: 'اسم الشارع، رقم العمارة، رقم الشقة',
      pickupBranch: 'اختر فرع الاستلام',
      notes: 'ملاحظات إضافية',
      notesPlaceholder: 'بدون بصل، صوص جانبي...',
      paymentMethod: 'طريقة الدفع',
      payCardDemo: 'دفع بالبطاقة (تجريبي)',
      cashOnDelivery: 'الدفع عند الاستلام',
      orderSummary: 'ملخص الطلب',
      subtotal: 'المجموع الفرعي',
      deliveryFee: 'رسوم التوصيل',
      total: 'المجموع الكلي',
      placeOrder: 'تأكيد الطلب',
      processing: 'جاري المعالجة...',
      distanceFromBranch: 'المسافة من الفرع',
      deliveryRadius: 'نطاق التوصيل',
      deliveryAvailable: 'التوصيل متاح لهذا الموقع.',
      outsideRadius: 'عذرًا، هذا الموقع خارج نطاق توصيل الفرع المحدد. حرّك الموقع على الخريطة أو اختر فرعًا آخر أو اختر الاستلام من الفرع.',
    },
    paymentResult: {
      successTitle: 'تم استلام الطلب!',
      successDesc: 'تم تجهيز إشعار المطعم (وضع يدوي).',
      failureTitle: 'فشل الدفع',
      failureDesc: 'حدثت مشكلة أثناء معالجة الدفع.',
      whatsappReady: 'رسالة واتساب جاهزة للإرسال إلى المطعم.',
      sendWhatsapp: 'إرسال رسالة واتساب للمطعم',
      tryAgain: 'حاول مرة أخرى',
      returnHome: 'العودة للرئيسية',
    },
    contact: {
      eyebrow: 'تواصل معنا',
      title: 'أسئلة، طلبات خارجية، أو اقتراحات؟',
      subtitle: 'أرسل لنا رسالة وسنرد عليك قريباً — أو تجاوز النموذج وراسلنا مباشرة على واتساب للرد السريع.',
      whatsappBtn: 'راسلنا على واتساب',
      formName: 'الاسم',
      formNamePlaceholder: 'اسمك الكريم',
      formPhone: 'رقم الهاتف',
      formMessage: 'الرسالة',
      formMessagePlaceholder: 'أخبرنا كيف يمكننا مساعدتك...',
      formSubmit: 'افتح في واتساب',
      thanksTitle: 'شكراً، {name}!',
      thanksDesc: 'هذا نموذج تجريبي — في الموقع الفعلي، سيتم إرسال رسالتك إلى المطعم الآن.',
    }
  }
};

export const menuItemsAr: MenuItem[] = [
  {
    id: 'classic-burger',
    name: 'برغر كلاسيك سماش',
    description: 'قرص لحم ممتاز مسحوق بإتقان، جبنة شيدر ذائبة، خس مقرمش، طماطم طازجة، وصوصنا الخاص في خبز بريوش محمص.',
    price: '4.50', 
    image: '/images/menu/classic-burger.webp',
    category: 'burgers',
    tags: ['شائع'],
  },
  {
    id: 'double-smash',
    name: 'دبل سماش برغر',
    description: 'قرصين من اللحم الممتاز، شيدر مضاعف، بصل مكرمل، وصوص السماش السري لنكهة قوية لا تُقاوم.',
    price: '6.00',
    image: '/images/menu/double-smash.webp',
    category: 'burgers',
    featured: true,
    tags: ['الأكثر مبيعاً'],
  },
  {
    id: 'crispy-chicken',
    name: 'برغر دجاج مقرمش',
    description: 'فخذ دجاج مقرمش متبل بالحليب الرائب، مخلل، ومايونيز حار يقدم في خبز طري محمص بالزبدة.',
    price: '5.00',
    image: '/images/menu/crispy-chicken.webp',
    category: 'burgers',
    tags: ['مقرمش'],
  },
  {
    id: 'loaded-fries',
    name: 'بطاطا محمّلة',
    description: 'بطاطا مقرمشة مغطاة بصوص السماش، جبنة شيدر ذائبة، وقطع اللحم اللذيذة.',
    price: '3.25',
    image: '/images/menu/loaded-fries.webp',
    category: 'sides',
  },
  {
    id: 'chicken-wings',
    name: 'أجنحة دجاج',
    description: '6 قطع من أجنحة الدجاج الطرية بصوص المطعم الخاص، تقدم مع صوص للتغميس.',
    price: '4.00',
    image: '/images/menu/wings.webp',
    category: 'sides',
  },
  {
    id: 'soft-drinks',
    name: 'مشروبات غازية',
    description: 'بيبسي أو سفن أب أو ميرندا. باردة جداً، 330 مل.',
    price: '1.00',
    image: '/images/menu/soft-drinks.webp',
    category: 'drinks',
    options: ['بيبسي', 'سفن أب', 'ميرندا'],
  },
];



