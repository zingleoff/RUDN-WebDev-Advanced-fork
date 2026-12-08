import { afterAll, beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../app.ts";
import { pool } from "../db/pool.ts";
import { resetDb } from "./resetDb.ts";

describe("Cards API", () => {
  beforeEach(resetDb);

  afterAll(async () => {
    await pool.end();
  });

  it("GET /cards returns three cards without auth", async () => {
    const response = await request(app).get("/cards");

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(3);
  });
});
