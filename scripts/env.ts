import { existsSync } from "node:fs";
if (existsSync(".env.local")) process.loadEnvFile(".env.local");
if (!process.env.MONGODB_URI)
  throw Error("Set MONGODB_URI in .env.local first.");
