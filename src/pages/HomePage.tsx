import { useMemo, useState } from "react";
import Header from "../components/Header";
import ProductGrid from "../components/ProductGrid";
import CartDrawer from "../components/CartDrawer";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import Footer from "../components/Footer";


const HomePage = () => {
  const [search, setSearch] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("همه");
  const [selectedSubCategory, setSelectedSubCategory] = useState("همه");
  const { cartCount } = useCart();

  const filteredProducts = useMemo(() => {
    const value = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        !value ||
        product.title.toLowerCase().includes(value) ||
        product.description.toLowerCase().includes(value) ||
        product.category.toLowerCase().includes(value) ||
        product.subCategory?.toLowerCase().includes(value);

      const matchesCategory =
        selectedCategory === "همه" || product.category === selectedCategory;

      const matchesSubCategory =
        selectedSubCategory === "همه" ||
        product.subCategory === selectedSubCategory;

      return matchesSearch && matchesCategory && matchesSubCategory;
    });
  }, [search, selectedCategory, selectedSubCategory]);

  return (
    <div className="min-h-screen bg-gray-100">
      <Header
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={cartCount}
        search={search}
        setSearch={setSearch}
        onCategorySelect={(category, subCategory) => {
          setSelectedCategory(category);
          setSelectedSubCategory(subCategory || "همه");
        }}
      />

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      <main className="mx-auto max-w-7xl px-4 py-8">
<section className="mb-8 overflow-hidden rounded-3xl bg-linear-to-br from-green-50 via-white to-amber-50 p-6 shadow-sm sm:p-8">
  <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
    <div className="max-w-2xl">
      <p className="mb-3 inline-flex rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-green-700 shadow-sm backdrop-blur-sm sm:text-sm">
        فروشگاه آنلاین وایله
      </p>

      <h1 className="text-2xl font-extrabold leading-tight text-yellow-900 sm:text-4xl lg:text-5xl">
        طعم اصیل طبیعت
        <span className="block text-green-700">در وایله</span>
      </h1>

      <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
        مجموعه‌ای از روغن زیتون، انواع زیتون، رب انار، چای و محصولات طبیعی
        با کیفیتی مطمئن و طعمی اصیل برای یک انتخاب سالم و خوش‌مزه.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800 sm:text-sm">
          {selectedCategory !== "همه" ? selectedCategory : "همه محصولات"}
          {selectedSubCategory !== "همه" ? ` / ${selectedSubCategory}` : ""}
        </span>

        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800 sm:text-sm">
          ارسال مطمئن
        </span>

        <span className="rounded-full bg-lime-100 px-3 py-1 text-xs font-medium text-lime-800 sm:text-sm">
          محصولات طبیعی
        </span>
      </div>
    </div>

    <div className="relative mx-auto flex w-full max-w-sm items-center justify-center lg:mx-0">
      <div className="absolute -left-4 top-6 h-24 w-24 rounded-full bg-green-200/50 blur-2xl sm:h-32 sm:w-32" />
      <div className="absolute -right-2 bottom-4 h-20 w-20 rounded-full bg-amber-200/50 blur-2xl sm:h-28 sm:w-28" />

      <div className="relative grid w-full grid-cols-2 gap-3 sm:gap-4">
        <div className="rounded-2xl bg-white p-4 shadow-md ring-1 ring-gray-100">
          <div className="mb-2 text-3xl sm:text-4xl">🍾</div>
          <p className="text-sm font-bold text-gray-800 sm:text-base">روغن زیتون</p>
          <p className="mt-1 text-xs text-gray-500 sm:text-sm">طبیعی و خوش‌عطر</p>
        </div>

        <div className="translate-y-4 rounded-2xl bg-white p-4 shadow-md ring-1 ring-gray-100">
          <div className="mb-2 text-3xl sm:text-4xl">🍵</div>
          <p className="text-sm font-bold text-gray-800 sm:text-base">چای و دمنوش</p>
          <p className="mt-1 text-xs text-gray-500 sm:text-sm">آرامش در هر فنجان</p>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-md ring-1 ring-gray-100">
          <div className="mb-2 text-3xl sm:text-4xl">🍇</div>
          <p className="text-sm font-bold text-gray-800 sm:text-base">شیره انگور</p>
          <p className="mt-1 text-xs text-gray-500 sm:text-sm">اصیل و خوش‌طعم</p>
        </div>

        <div className="translate-y-4 rounded-2xl bg-white p-4 shadow-md ring-1 ring-gray-100">
          <div className="mb-2 text-3xl sm:text-4xl">🌿</div>
          <p className="text-sm font-bold text-gray-800 sm:text-base">انواع زیتون</p>
          <p className="mt-1 text-xs text-gray-500 sm:text-sm">تازه و متنوع</p>
        </div>
      </div>
    </div>
  </div>
</section>


        {filteredProducts.length > 0 ? (
          <ProductGrid products={filteredProducts} />
        ) : (
          <div className="rounded-2xl bg-white p-6 text-center text-gray-500 shadow-sm">
            محصولی پیدا نشد.
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
