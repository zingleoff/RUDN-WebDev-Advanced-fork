import pg from "pg";

const { Pool } = pg;

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL не задан. Скопируйте .env.example в .env");
}

export const pool = new Pool({ connectionString });
