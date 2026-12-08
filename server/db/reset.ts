import { readFile } from "node:fs/promises";
import { pool } from "./pool.ts";

const schema = await readFile(new URL("./schema.sql", import.meta.url), "utf8");
const seed = await readFile(new URL("./seed.sql", import.meta.url), "utf8");

try {
  await pool.query("BEGIN");
  await pool.query(schema);
  await pool.query(seed);
  await pool.query("COMMIT");
  console.log("База данных сброшена и заполнена начальными данными");
} catch (error) {
  await pool.query("ROLLBACK");
  throw error;
} finally {
  await pool.end();
}
