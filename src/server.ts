import "dotenv/config";
import express from "express";
import cors from "cors";
import db from "./config/db";
// Imported files
import CreateBusRoute from "./route/busRoute";

const PORT = Number(process.env.PORT) || 5000;
const app = express();
app.use(cors());
app.use(express.json());        // <-- parses application/json
app.use(express.urlencoded({ extended: true }));


//Routes
app.use("/api", CreateBusRoute);

// Server
async function startServer(): Promise<void> {
  try {
    await db.query("SELECT NOW()");

    console.log("PostgreSQL connected successfully!");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);

    await db.end();

    process.exit(1);
  }
}

startServer();

