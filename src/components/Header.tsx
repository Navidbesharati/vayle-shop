import { useState } from "react";
import {
  Search,
  Phone,
  User,
  ShoppingCart,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { Link } from "react-router-dom";
import { categories } from "../data/navigationData";
import { topLinks } from "../data/sitePages";
import type { Category, HeaderProps } from "../types";

const MegaMenu = ({
  category,
  onCategorySelect,
}: {
  category: Category;
  onCategorySelect: (category: string, subCategory?: string) => void;
}) => {
  return (
    <div className="absolute top-full right-0 z-50 w-152 rounded-b-lg border-t-2 border-blue-500 bg-white p-6 shadow-xl">
      <h3 className={`mb-4 text-lg font-bold ${category.colorClass}`}>
        {category.name}
      </h3>

      <div className="grid grid-cols-2 gap-4">
        {category.subCategories.map((sub) => (
          <button
            key={sub.id}
            onClick={() => onCategorySelect(category.name, sub.name)}
            className="py-1 text-right text-gray-700 hover:text-blue-600 hover:underline"
          >
            {sub.name}
          </button>
        ))}
      </div>
    </div>
  );
};



const MobileMenu = ({
  isOpen,
  onClose,
  onCategorySelect,
}: {
  isOpen: boolean;
  onClose: () => void;
  onCategorySelect: (category: string, subCategory?: string) => void;
}) => {
  const [openCategory, setOpenCategory] = useState<string | null>(null);

  const toggleCategory = (id: string) => {
    setOpenCategory(openCategory === id ? null : id);
  };

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/50" onClick={onClose} />
      )}

      <div
        className={`fixed top-0 right-0 z-50 h-full w-3/4 max-w-xs bg-white shadow-2xl transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="text-xl font-bold text-gray-800">منو</h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 hover:bg-gray-100"
          >
            <X size={24} />
          </button>
        </div>

        <div className="h-full overflow-y-auto pb-20">
          <Link
            to="/"
            onClick={onClose}
            className="flex items-center gap-2 border-b p-4 hover:bg-gray-50"
          >
            <span className="font-bold">خانه</span>
          </Link>

          {categories.map((cat) => (
            <div key={cat.id} className="border-b">
              <button
                onClick={() => toggleCategory(cat.id)}
                className="flex w-full items-center justify-between p-4 text-right hover:bg-gray-50"
              >
                <span className="font-medium">{cat.name}</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform ${openCategory === cat.id ? "rotate-180" : ""
                    }`}
                />
              </button>

              <div
                className={`overflow-hidden bg-gray-50 transition-all duration-300 ${openCategory === cat.id ? "max-h-96" : "max-h-0"
                  }`}
              >
                {cat.subCategories.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => {
                      onCategorySelect(cat.name, sub.name);
                      onClose();
                    }}
                    className="block w-full p-3 pr-8 text-right text-sm text-gray-600 hover:text-blue-600"
                  >
                    {sub.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};




const UserMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-lg bg-amber-400 p-1 transition hover:bg-amber-500"
      >
        <User size={24} className="text-gray-700" />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-2 w-44 rounded-xl bg-white p-2 shadow-lg">
          <button className="block w-full rounded-lg px-3 py-2 text-right text-sm text-gray-700 hover:bg-gray-100">
            پروفایل
          </button>
          <button className="block w-full rounded-lg px-3 py-2 text-right text-sm text-gray-700 hover:bg-gray-100">
            سفارش‌ها
          </button>
          <button className="block w-full rounded-lg px-3 py-2 text-right text-sm text-gray-700 hover:bg-gray-100">
            علاقه‌مندی‌ها
          </button>
          <button className="block w-full rounded-lg px-3 py-2 text-right text-sm text-red-600 hover:bg-red-50">
            خروج
          </button>
        </div>
      )}
    </div>
  );
};

const Header = ({
  onOpenCart,
  cartCount,
  search,
  setSearch,
  onCategorySelect,
}: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-30 bg-white shadow-sm">
      <div className="hidden items-center justify-between border-b px-6 py-2 text-sm text-gray-600 md:flex">
        <div className="flex gap-4">
          {topLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="hover:text-blue-600"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Phone size={16} className="text-green-500 fill-green-500" />
          <span className="font-medium">021-12345678</span>
          <span className="text-gray-600">|</span>
          <span className="font-medium">021-87654321</span>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 px-6 py-4 md:flex-row">
        <Link
          to="/"
          className="text-2xl font-bold tracking-tighter text-blue-600"
        >
          وایله
        </Link>

        <div className="relative w-full max-w-2xl flex-1">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجوی روغن زیتون، زیتون، رب انار، چای..."
            className="w-full rounded-lg bg-gray-100 py-2 px-4 pr-4 pl-10 outline-none ring-0 focus:ring-2 focus:ring-blue-500"
          />
          <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
        </div>

        <div className="hidden items-center gap-2 rounded-lg bg-amber-400 p-2 transition hover:bg-amber-500 md:flex">
          <UserMenu />
        </div>
      </div>

      <div className="hidden border-t bg-gray-50 md:block">
        <div className="flex items-center justify-between px-6 py-2">
          <nav className="flex items-center gap-6">
            <Link
              to="/"
              className="flex items-center gap-2 font-bold text-gray-800 hover:text-blue-600"
            >
              <span>🏠</span>
              خانه
            </Link>

            {categories.map((cat) => (
              <div
                key={cat.id}
                className="relative"
                onMouseEnter={() => setHoveredCategory(cat.id)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <button
                  onClick={() => onCategorySelect(cat.name)}
                  className="flex items-center gap-1 py-2 font-medium text-gray-700 hover:text-blue-600"
                >
                  {cat.name}
                  <ChevronDown size={14} />
                </button>

                {hoveredCategory === cat.id && (
                  <MegaMenu category={cat} onCategorySelect={onCategorySelect} />
                )}
              </div>
            ))}
          </nav>

          <div
            className="relative cursor-pointer transition hover:text-blue-600"
            onClick={onOpenCart}
          >
            <ShoppingCart size={28} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-b bg-white px-4 py-3 md:hidden">
        <div className="flex items-center gap-2">
          <button onClick={() => setIsMobileMenuOpen(true)} className="p-2">
            <Menu size={24} />
          </button>
          <Link to="/" className="text-lg font-bold">
            وایله
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <UserMenu />
          <div onClick={onOpenCart} className="relative cursor-pointer">
            <ShoppingCart size={24} className="text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4 overflow-x-auto whitespace-nowrap border-b bg-gray-50 px-4 py-2 text-xs text-gray-500 md:hidden">
        {topLinks.map((item) => (
          <Link key={item.path} to={item.path}>
            {item.label}
          </Link>
        ))}
      </div>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onCategorySelect={onCategorySelect}
      />

      <button
        onClick={() => onCategorySelect("همه")}
        className="font-medium text-gray-700 hover:text-blue-600"
      >
        همه محصولات
      </button>
    </header>
  );
};

export default Header;
