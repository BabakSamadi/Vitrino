import { useState } from "react";
import type { ReactNode } from "react";
import {
  Heart,
  ShoppingCart,
  Search,
  Menu,
  X,
  ChevronDown,
  LayoutGrid,
  Home,
} from "lucide-react";
import { megaMenu, simpleMenus } from "../data/menuData";

// ---------- نوع Props ----------
interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  cartCount?: number;
  wishlistCount?: number;
}

// ---------- کامپوننت آکاردئون (برای منوی موبایل) ----------
interface MobileAccordionProps {
  title: string;
  icon?: ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
}

function MobileAccordion({
  title,
  icon,
  isOpen,
  onToggle,
  children,
}: MobileAccordionProps) {
  return (
    <li>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm font-medium text-slate-800 hover:bg-gray-100"
      >
        <span className="flex items-center gap-2">
          {icon}
          {title}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-gray-500 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && <div className="pb-2 ps-6">{children}</div>}
    </li>
  );
}

// ---------- کامپوننت اصلی Header ----------
export default function Header({
  searchQuery,
  onSearchChange,
  cartCount = 0,
  wishlistCount = 0,
}: HeaderProps) {
  // باز یا بسته بودن کشوی موبایل
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // اسم بخشی که الان باز است (null یعنی هیچ‌کدام)
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const toggleMenu = (name: string) => {
    setOpenMenu(openMenu === name ? null : name);
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="w-full border-b border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-24 items-center justify-between gap-4">
          {/* لوگو و عنوان */}
          <div className="flex items-center gap-2">
            <img
              src="/images/logo.jpg"
              alt="لوگوی Vitrino"
              className="h-16 w-16 rounded-lg object-cover"
            />
            <h2 className="text-xl font-extrabold text-slate-900">Vitrino</h2>
          </div>

          {/* جستجو (دسکتاپ) */}
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="relative hidden w-full max-w-md flex-1 md:block"
          >
            <input
              type="search"
              placeholder="جستجو در محصولات..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full rounded-lg border border-gray-300 py-2 pe-4 ps-10 text-sm outline-none transition focus:border-blue-500"
            />
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
          </form>

          {/* آیکون‌ها و دکمه‌ها */}
          <div className="flex items-center gap-3">
            {/* دکمه باز کردن منوی موبایل */}
            <button
              type="button"
              aria-label="باز کردن منو"
              onClick={() => setIsMenuOpen(true)}
              className="rounded-full p-2 text-gray-700 hover:bg-gray-100 md:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>

            {/* علاقه‌مندی‌ها */}
            <button
              type="button"
              aria-label="علاقه‌مندی‌ها"
              className="relative rounded-full p-2 text-gray-700 transition hover:bg-gray-100"
            >
              <Heart className="h-6 w-6" />
              {wishlistCount > 0 && (
                <span className="absolute -end-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-400 px-1 text-xs font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* سبد خرید */}
            <button
              type="button"
              aria-label="سبد خرید"
              className="relative rounded-full p-2 text-gray-700 transition hover:bg-gray-100"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -end-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-400 px-1 text-xs font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* ورود و ثبت‌نام (فقط دسکتاپ؛ در موبایل داخل کشو است) */}
            <button
              type="button"
              className="hidden rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 md:block"
            >
              ورود | ثبت‌نام
            </button>
          </div>
        </div>
      </div>

      {/* ================= منوی موبایل ================= */}

      {/* پس‌زمینه تیره */}
      <div
        onClick={closeMenu}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity md:hidden ${
          isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* کشو */}
      <aside
        className={`fixed inset-y-0 right-0 z-50 flex w-72 max-w-[85%] flex-col bg-white shadow-xl transition-transform duration-300 md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* بالای کشو: لوگو + دکمه بستن */}
        <div className="flex items-center justify-between border-b border-gray-100 p-4">
          <div className="flex items-center gap-2">
            <img
              src="/images/logo.jpg"
              alt="لوگوی Vitrino"
              className="h-12 w-12 rounded-lg object-cover"
            />
            <h2 className="text-xl font-extrabold text-slate-900">Vitrino</h2>
          </div>

          <button
            type="button"
            aria-label="بستن منو"
            onClick={closeMenu}
            className="rounded-full p-2 hover:bg-gray-100"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* جستجو */}
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="relative px-4 pt-4"
        >
          <input
            type="search"
            placeholder="جستجو در محصولات..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-lg border border-gray-300 py-2 pe-4 ps-10 text-sm outline-none focus:border-blue-500"
          />
          <Search className="pointer-events-none absolute start-7 top-1/2 mt-2 h-4 w-4 -translate-y-1/2 text-gray-500" />
        </form>

        {/* لینک‌ها */}
        <nav className="flex-1 overflow-y-auto p-2">
          <ul className="space-y-1">
            {/* خانه */}
            <li>
              <a
                href="/"
                onClick={closeMenu}
                className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium text-slate-800 hover:bg-gray-100"
              >
                <Home className="h-5 w-5" />
                خانه
              </a>
            </li>

            {/* دسته‌بندی‌ها (مگامنو) */}
            <MobileAccordion
              title="دسته‌بندی‌ها"
              icon={<LayoutGrid className="h-5 w-5" />}
              isOpen={openMenu === "categories"}
              onToggle={() => toggleMenu("categories")}
            >
              {megaMenu.map((col) => (
                <div key={col.title} className="mb-3">
                  <h3 className="px-3 py-1 text-xs font-bold text-gray-900">
                    {col.title}
                  </h3>
                  <ul>
                    {col.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={closeMenu}
                          className="block rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </MobileAccordion>

            {/* منوهای ساده: محصولات، بلاگ، درباره ما */}
            {simpleMenus.map((menu) => (
              <MobileAccordion
                key={menu.label}
                title={menu.label}
                icon={menu.icon}
                isOpen={openMenu === menu.label}
                onToggle={() => toggleMenu(menu.label)}
              >
                <ul>
                  {menu.items.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={closeMenu}
                        className="block rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </MobileAccordion>
            ))}
          </ul>
        </nav>

        {/* دکمه ورود پایین کشو */}
        <div className="border-t border-gray-100 p-4">
          <button
            type="button"
            className="w-full rounded-lg bg-blue-500 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            ورود | ثبت‌نام
          </button>

          <button
            type="button"
            className="w-full rounded-lg bg-red-500 py-2.5 text-sm font-medium text-white transition hover:bg-red-700"
          >
            خروج
          </button>
        </div>
      </aside>
    </header>
  );
}
