import type { Request, Response } from "express";
import { findAll, create, Product } from "../services/product.services";

export const getAllProducts = (_req: Request, res: Response) => {
  try {
    const products = findAll();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getProductById = (req: Request, res: Response) => {
  try {
    const productId = Number(req.params.id);
    const product = findAll().find((p) => p.id === productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const createProduct = (req: Request, res: Response) => {
  try {
    const { name, price } = req.body;

    if (!name || typeof price !== "number" || price <= 0) {
      return res.status(400).json({ message: "Invalid product data" });
    }

    const newProduct: Product = create(name, price);
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
