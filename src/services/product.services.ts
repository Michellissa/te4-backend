export type Product = {
  id: number;
  name: string;
  price: number;
};

let products: Product[] = [
  { id: 1, name: "Laptop", price: 999.99 },
  { id: 2, name: "Smartphone", price: 499.99 },
];

export const findAll = (): Product[] => {
  return products;
};

export const findById = (id: number): Product => {
  const product = products.find((p) => p.id === id);
  if (!product) {
    throw new Error("Product not found");
  }
  return product;
};

export const create = (name: string, price: number): Product => {
  if (!name || price <= 0) {
    throw new Error("Invalid product data");
  }

  const newProduct: Product = {
    id: products.length + 1,
    name,
    price,
  };

  products.push(newProduct);
  return newProduct;
};
