import dotenv from "dotenv";
import { CreateApp } from "./app";
dotenv.config();
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
const app = CreateApp();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
