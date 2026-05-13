import { setupExpressApp } from "./app.js";
import { config } from "dotenv";
import prisma from "./lib/prisma.js";

config();

const PORT = parseInt(process.env.PORT) || 3000;

async function startServer() {
  try {
    await prisma.$connect();
    console.log("Database connected successfully");
    const app = setupExpressApp();
    app.listen(PORT, () => {
      console.log(`Server started on port ${PORT} - (${process.env.NODE_ENV || "development"} mode)`);
    });
  } catch (error) {
    console.log("Error starting the server", error);
    process.exit(1);
  }
}

startServer();
