import {
  Product,
  type ProductData,
  type ProductRepository,
  type ProductResponse,
} from "../domain/domain";

export class FetchProductApi implements ProductRepository {
  async fetchProducts(): Promise<ProductResponse[]> {
    const res = await fetch("/products");
    return res.json();
  }

  async addProduct(data: ProductData): Promise<ProductResponse> {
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
