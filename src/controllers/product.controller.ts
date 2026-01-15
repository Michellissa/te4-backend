import type { Request, Response } from "express";

let products = [
  { id: 1, name: "Laptop", price: 999.99 },
  { id: 2, name: "Smartphone", price: 499.99 },
];

export const getAllProducts = (_req: Request, res: Response) => {
  res.status(200).json(products);
};

export const getProductById = (req: Request, res: Response) => {
  const productId = Number(req.params.id);

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json(product);
};

export const createProduct = (req: Request, res: Response) => {
  const { name, price } = req.body;

  if (!name || typeof price !== "number") {
    return res.status(400).json({ message: "Invalid product data" });
  }

  const newProduct = {
    id: products.length + 1,
    name,
    price,
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
};
