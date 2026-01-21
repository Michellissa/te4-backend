import express, { type Request, type Response } from "express";
import userRoutes from "./routes/user.routes";
import productRoutes from "./routes/product.routes";
import { User } from "./models/user.models";
export const CreateApp = () => {
  const app = express();
  app.use(express.json());
  app.use("/api/users", userRoutes);
  app.use("/api/products", productRoutes);
  app.use("/api/products/:id", productRoutes);
  app.use("/api/")

  app.get("/Health", (req: Request, res: Response) => {
    res.status(200).json({ status: "OK", time: new Date().toISOString() });
  });
  return app;
};
