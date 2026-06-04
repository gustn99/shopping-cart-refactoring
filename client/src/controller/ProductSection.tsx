import { useState } from "react";
import type { ProductRepository } from "../domain/domain";
import { useProductService } from "../service/useProductService";

interface ProductSectionProps {
  repository: ProductRepository;
}

export default function ProductSection({ repository }: ProductSectionProps) {
  const { products, error, addProduct, deleteProduct } =
    useProductService(repository);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleAdd = async () => {
    const success = await addProduct(name, Number(price));
    if (success) {
      setName("");
      setPrice("");
    }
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
            <button onClick={() => deleteProduct(product.id)}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
