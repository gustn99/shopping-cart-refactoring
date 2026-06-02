// 서버 <-> 프론트 간의 계약
// 어디로 어떻게?

import { Product, type ProductData } from "./domain";

export interface ProductRespnose extends ProductData {
  id: number;
}

export interface ProductApi {
  fetchProducts(): Promise<ProductRespnose[]>;
  addProduct(product: ProductData): Promise<ProductRespnose>;
  deleteProduct(id: number): Promise<void>;
}

export class FetchProductApi implements ProductApi {
  async fetchProducts(): Promise<ProductRespnose[]> {
    const res = await fetch("/products");
    return res.json();
  }

  async addProduct(data: ProductData): Promise<ProductRespnose> {
    // 도메인 객체를 통한 검증
    const product = Product.create(data);

    const res = await fetch("/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product.toJSON()),
    });
    return res.json();
  }

  async deleteProduct(id: number): Promise<void> {
    await fetch(`/products/${id}`, { method: "DELETE" });
  }
}
