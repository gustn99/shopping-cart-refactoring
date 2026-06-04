import { useState, useEffect, useCallback } from "react";
import type { ProductRepository, ProductResponse } from "../domain/domain";

export function useProductService(repository: ProductRepository) {
  const [products, setProducts] = useState<ProductResponse[]>([]);
  const [error, setError] = useState("");

  const fetchProducts = useCallback(async () => {
    try {
      const data = await repository.fetchProducts();
      setProducts(data);
    } catch (e) {
      setError("상품을 불러오는 데 실패했습니다.");
    }
  }, [repository]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const addProduct = async (name: string, price: number) => {
    try {
      setError("");
      const newProduct = await repository.addProduct({ name, price });
      setProducts((prev) => [...prev, newProduct]);
      return true;
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("상품 추가에 실패했습니다.");
      }
      return false;
    }
  };

  const deleteProduct = async (id: number) => {
    try {
      await repository.deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (e) {
      setError("상품 삭제에 실패했습니다.");
    }
  };

  return {
    products,
    error,
    addProduct,
    deleteProduct,
    setError,
  };
}
