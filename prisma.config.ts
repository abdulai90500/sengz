import { defineConfig } from "prisma/config";

// SENGZ – Prisma 7 configuration
// Set DATABASE_URL in your .env file before running migrations or generate.

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: process.env.DATABASE_URL ?? "postgresql://localhost:5432/sengz",
  },
});
