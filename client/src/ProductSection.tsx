// src/ProductPage.tsx  — 모든 게 여기 있다
import { useState, useEffect } from "react";
import type { ProductApi, ProductRespnose } from "./api";

interface ProductSectionProps {
  api: ProductApi;
}

export default function ProductSection({ api }: ProductSectionProps) {
  const [products, setProducts] = useState<ProductRespnose[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api.fetchProducts().then(setProducts);
  }, [api]);

  const handleAdd = async () => {
    try {
      setError("");
      const product = await api.addProduct({ name, price: Number(price) });
      setProducts((prev) => [...prev, product]);
      setName("");
      setPrice("");
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      }
    }
  };

  const handleDelete = async (id: number) => {
    await api.deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="상품명"
      />
      <input
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="가격"
        type="number"
      />
      <button onClick={handleAdd}>추가</button>
      {error && <p>{error}</p>}
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} — {product.price.toLocaleString()}원
            <button onClick={() => handleDelete(product.id)}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
