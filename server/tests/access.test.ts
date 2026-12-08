import request from "supertest";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { app } from "../app.ts";
import { pool } from "../db/pool.ts";
import { resetDb } from "./resetDb.ts";

describe("Card access rules", () => {
  beforeEach(resetDb);

  afterAll(async () => {
    await pool.end();
  });

  it("allows public reads and rejects mutations without auth", async () => {
    const read = await request(app).get("/cards");
    const create = await request(app).post("/cards").send({ title: "Без входа" });

    expect(read.status).toBe(200);
    expect(create.status).toBe(401);
  });

  it("allows Anna to create and delete her card", async () => {
    const anna = request.agent(app);
    await anna.post("/auth/login").send({ email: "anna@example.com", password: "qwerty123" });

    const create = await anna.post("/cards").send({ title: "Карточка Анны в тесте" });
    expect(create.status).toBe(201);
    expect(create.body.title).toBe("Карточка Анны в тесте");

    const remove = await anna.delete("/cards/1");
    expect(remove.status).toBe(204);
  });

  it("forbids Anna to delete Boris card and allows moderator", async () => {
    const anna = request.agent(app);
    await anna.post("/auth/login").send({ email: "anna@example.com", password: "qwerty123" });

    const forbidden = await anna.delete("/cards/2");
    expect(forbidden.status).toBe(403);

    const boris = request.agent(app);
    await boris.post("/auth/login").send({ email: "boris@example.com", password: "qwerty123" });

    const allowed = await boris.delete("/cards/2");
    expect(allowed.status).toBe(204);
  });

  it("returns 404 for missing card and 400 for invalid id", async () => {
    const boris = request.agent(app);
    await boris.post("/auth/login").send({ email: "boris@example.com", password: "qwerty123" });

    expect((await boris.delete("/cards/999")).status).toBe(404);
    expect((await boris.delete("/cards/abc")).status).toBe(400);
  });
});
