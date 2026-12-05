import { ShoppingBag, Newspaper, Contact } from "lucide-react";

export const megaMenu = [
  {
    title: "کالای دیجیتال",
    links: [
      { label: "موبایل", href: "/category/mobile" },
      { label: "لپ‌تاپ", href: "/category/laptop" },
      { label: "تبلت", href: "/category/tablet" },
      { label: "هدفون", href: "/category/headphone" },
    ],
  },
  {
    title: "خانه و آشپزخانه",
    links: [
      { label: "لوازم برقی", href: "/category/appliances" },
      { label: "دکوراسیون", href: "/category/decor" },
      { label: "ظروف", href: "/category/dishes" },
      { label: "مبلمان", href: "/category/furniture" },
    ],
  },
  {
    title: "مد و پوشاک",
    links: [
      { label: "مردانه", href: "/category/men" },
      { label: "زنانه", href: "/category/women" },
      { label: "بچگانه", href: "/category/kids" },
      { label: "کیف و کفش", href: "/category/bags-shoes" },
    ],
  },
  {
    title: "ورزش و سفر",
    links: [
      { label: "تجهیزات ورزشی", href: "/category/sport" },
      { label: "کمپینگ", href: "/category/camping" },
      { label: "چمدان", href: "/category/luggage" },
      { label: "دوچرخه", href: "/category/bike" },
    ],
  },
];

export const simpleMenus = [
  {
    label: "محصولات",
    icon: <ShoppingBag className="h-4" />,
    items: [
      { label: "جدیدترین‌ها", href: "/products/new" },
      { label: "پرفروش‌ترین‌ها", href: "/products/best-sellers" },
      { label: "تخفیف‌دارها", href: "/products/sale" },
    ],
  },
  {
    label: "بلاگ",
    icon: <Newspaper className="h-4" />,
    items: [
      { label: "آموزش‌ها", href: "/blog/tutorials" },
      { label: "اخبار", href: "/blog/news" },
      { label: "راهنمای خرید", href: "/blog/guides" },
    ],
  },
  {
    label: "درباره ما",
    icon: <Contact className="h-4" />,
    items: [
      { label: "تیم ما", href: "/about/team" },
      { label: "تماس با ما", href: "/about/contact" },
      { label: "سوالات متداول", href: "/about/faq" },
    ],
  },
];