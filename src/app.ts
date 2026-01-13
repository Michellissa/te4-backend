import express, { type Request, type Response } from "express";
import { time } from "node:console";
import { stat } from "node:fs";

export const CreateApp = () => {
  const app = express();
  app.use(express.json());

  app.get("/Health", (req: Request, res: Response) => {
    res.status(200).json({ status: "OK", time: new Date().toISOString() });
  });
  return app;
};
