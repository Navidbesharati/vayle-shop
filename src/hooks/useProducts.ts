import { useEffect, useState } from "react";
import api from "../api/axios";
import type { Product } from "../types";

interface ProductsResponse {
  products: Product[];
}

export default function useProducts(search: string) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");

      try {
        const endpoint = search.trim()
          ? `/products/search?q=${encodeURIComponent(search)}`
          : "/products?limit=16";

        const { data } = await api.get<ProductsResponse>(endpoint);
        setProducts(data.products || []);
      } catch {
        setError("دریافت محصولات با خطا مواجه شد.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search]);

  return { products, loading, error };
}
