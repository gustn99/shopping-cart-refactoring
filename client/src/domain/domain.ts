// 프론트 -> 서버 요청 계약
// 무엇을?

export interface ProductData {
  name: string;
  price: number;
}

export interface ProductResponse extends ProductData {
  id: number;
}

export interface ProductRepository {
  fetchProducts(): Promise<ProductResponse[]>;
  addProduct(product: ProductData): Promise<ProductResponse>;
  deleteProduct(id: number): Promise<void>;
}

export class Product {
  private readonly _name: string;
  private readonly _price: number;

  private constructor(name: string, price: number) {
    this._name = name;
    this._price = price;
  }

  static create({ name, price }: ProductData): Product {
    if (name.length === 0 || name.length > 100) {
      throw new Error("상품명은 1~100자여야 합니다");
    }
    if (price <= 0) {
      throw new Error("가격은 0보다 커야 합니다");
    }
    return new Product(name, price);
  }

  get name() {
    return this._name;
  }

  get price() {
    return this._price;
  }

  toJSON(): ProductData {
    return {
      name: this._name,
      price: this._price,
    };
  }
}
