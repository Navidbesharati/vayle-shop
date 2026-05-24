import { useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "../types";
import { formatCurrency } from "../utils/helpers";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-80 w-full rounded-xl object-cover"
        />
      </Link>

      <Link to={`/product/${product.id}`}>
        <h3 className="mt-4 line-clamp-2 font-bold text-gray-800 hover:text-blue-600">
          {product.title}
        </h3>
      </Link>

      <p className="mt-2 text-sm text-gray-500">{product.category}</p>

      <div className="mt-4 flex items-center justify-between">
        <span className="font-bold text-blue-600">
          {formatCurrency(product.price)}
        </span>
        <button
          onClick={handleAddToCart}
          className="rounded-xl bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
        >
          افزودن به سبد +
        </button>
      </div>

      {added && (
        <div className="mt-3 rounded-xl font-bold bg-green-100 px-3 py-2 text-sm text-green-700">
          محصول به سبد خرید اضافه شد.
        </div>
      )}

      <Link
        to={`/product/${product.id}`}
        className="mt-3 block rounded-xl border border-gray-300 px-4 py-2 text-center bg-amber-300 text-sm text-gray-700 hover:bg-amber-400"
      >
        مشاهده جزئیات
      </Link>
    </div>
  );
};

export default ProductCard;
