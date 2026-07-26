import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import adapter from "@prisma/adapter-pg";

const prisma = new PrismaClient({
  adapter: adapter({ url: process.env.DATABASE_URL }),
});

export default prisma;
