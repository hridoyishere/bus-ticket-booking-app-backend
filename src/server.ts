import express, { Request, Response } from "express";
import db from "./config/db";
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Server is running!" });
});
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

