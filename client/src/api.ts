export interface Product {
  id: number;
  name: string;
  price: number;
}

export interface ProductApi {
  fetchProducts(): Promise<Product[]>;
  addProduct(product: Omit<Product, "id">): Promise<Product>;
  deleteProduct(id: number): Promise<void>;
}

export class FetchProductApi implements ProductApi {
  async fetchProducts(): Promise<Product[]> {
    const res = await fetch("/products");
    return res.json();
  }

  async addProduct(product: Omit<Product, "id">): Promise<Product> {
    const res = await fetch("/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    return res.json();
  }

  async deleteProduct(id: number): Promise<void> {
    await fetch(`/products/${id}`, { method: "DELETE" });
  }
}
