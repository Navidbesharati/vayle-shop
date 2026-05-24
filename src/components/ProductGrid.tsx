import type { Product } from "../types";
import ProductCard from "./ProductCard";

const ProductGrid = ({ products }: { products: Product[] }) => {
  if (!products.length) {
    return (
      <div className="rounded-2xl bg-white py-16 text-center text-gray-500 shadow-sm">
        محصولی پیدا نشد.
      </div>
    );
  }

  return (
    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
};

export default ProductGrid;
