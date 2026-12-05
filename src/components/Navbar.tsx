import { ChevronDown, LayoutGrid, Home } from "lucide-react";

import { megaMenu, simpleMenus } from "../data/menuData";

const triggerClass =
  "flex h-12 items-center gap-1 px-4 text-sm font-medium text-gray-700 hover:text-blue-600";

const panelClass =
  "invisible absolute top-full z-50 bg-white opacity-0 shadow-lg transition-all duration-200 " +
  "group-hover:visible group-hover:opacity-100 " +
  "group-focus-within:visible group-focus-within:opacity-100";

export default function Navbar() {
  return (
    <nav className="relative hidden bg-white md:block">
      <div className="mx-auto max-w-7xl px-4">
        <ul className="flex items-center">
          {/* لینک ساده */}
          <li>
            <a href="/" className={triggerClass}>
              <Home className="h-5" />
              خانه
            </a>
          </li>

          {/* مگامنو */}
          <li className="group">
            <button type="button" className={triggerClass}>
              <LayoutGrid className="h-5" /> دسته‌بندی‌ها
              <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
            </button>

            <div className={`${panelClass} inset-x-0 border-t border-gray-100`}>
              <div className="mx-auto grid max-w-7xl grid-cols-4 gap-8 px-4 py-6">
                {megaMenu.map((col) => (
                  <div key={col.title}>
                    <h3 className="mb-3 border-b border-gray-100 pb-2 font-bold text-gray-900">
                      {col.title}
                    </h3>
                    <ul className="space-y-2">
                      {col.links.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            className="text-sm text-gray-600 hover:text-blue-600"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </li>

          {/* زیرمنوهای ساده */}
          {simpleMenus.map((menu) => (
            <li key={menu.label} className="group relative">
              <button type="button" className={triggerClass}>
                {menu.icon}
                {menu.label}
                <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
              </button>

              <ul
                className={`${panelClass} start-0 w-48 rounded-b-lg border border-gray-100 py-2`}
              >
                {menu.items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-blue-600"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}