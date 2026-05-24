import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../components/Header";
import CartDrawer from "../components/CartDrawer";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import { formatCurrency } from "../utils/helpers";
import Footer from "../components/Footer";


const ProductDetailsPage = () => {
  const { id } = useParams();
  const { addToCart, cartCount } = useCart();

  const [search, setSearch] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [added, setAdded] = useState(false);

  const product = products.find((item) => item.id === Number(id));

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  if (!product) {
    return (
      <>
        <Header
          onOpenCart={() => setIsCartOpen(true)}
          cartCount={cartCount}
          search={search}
          setSearch={setSearch}
           onCategorySelect={() => {}}
        />

        <div className="min-h-screen bg-gray-100 p-6">
          <div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow-sm">
            <h1 className="text-2xl font-bold text-gray-800">محصول پیدا نشد</h1>
            <Link
              to="/"
              className="mt-6 inline-block rounded-xl bg-blue-600 px-5 py-3 text-white"
            >
              بازگشت
            </Link>
          </div>
        </div>

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
        />
      </>
    );
  }

  return (
    <>
      <Header
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={cartCount}
        search={search}
        setSearch={setSearch}
         onCategorySelect={() => {}}
      />

      <div className="min-h-screen bg-gray-100 p-6">
        <div className="mx-auto max-w-6xl rounded-3xl bg-white p-8 shadow-sm">
          <div className="mb-4">
            <Link to="/" className="text-sm text-blue-600 hover:underline">
              بازگشت به فروشگاه
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="h-95 w-full rounded-2xl object-cover"
            />

            <div>
              <p className="text-sm text-gray-500">وایله / {product.category}</p>

              <h1 className="mt-2 text-3xl font-extrabold text-gray-800">
                {product.title}
              </h1>

              <p className="mt-6 leading-8 text-gray-600">
                {product.description}
              </p>

              <div className="mt-8 rounded-2xl bg-gray-50 p-5">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">قیمت</span>
                  <span className="text-2xl font-extrabold text-blue-600">
                    {formatCurrency(product.price)}
                  </span>
                </div>
              </div>

              {added && (
                <div className="mt-4 font-bold rounded-xl bg-green-100 px-4 py-3 text-sm text-green-700">
                  محصول به سبد خرید اضافه شد.
                </div>
              )}

              <div className="mt-6 flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className="rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
                >
                  افزودن به سبد خرید
                </button>

                <button
                  onClick={() => setIsCartOpen(true)}
                  className="rounded-xl border border-gray-300 px-6 py-3 text-gray-700 hover:bg-gray-50"
                >
                  باز کردن سبد
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />

        <Footer />
    </>
  );
};

export default ProductDetailsPage;
