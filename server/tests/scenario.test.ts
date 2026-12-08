import request from "supertest";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { app } from "../app.ts";
import { pool } from "../db/pool.ts";
import { resetDb } from "./resetDb.ts";

describe("Auth and card scenario", () => {
  beforeEach(resetDb);

  afterAll(async () => {
    await pool.end();
  });

  it("registers, authenticates, protects cards, and logs out", async () => {
    const agent = request.agent(app);

    expect((await agent.post("/auth/register").send({ email: "ivan@example.com", password: "test1234" })).status).toBe(201);

    expect((await agent.post("/cards").send({ title: "До входа" })).status).toBe(401);

    const login = await agent.post("/auth/login").send({ email: "anna@example.com", password: "qwerty123" });
    expect(login.status).toBe(200);

    const create = await agent.post("/cards").send({ title: "Сценарная карточка" });
    expect(create.status).toBe(201);

    const cards = await agent.get("/cards");
    expect(cards.body.some((card: { title: string }) => card.title === "Сценарная карточка")).toBe(true);

    expect((await agent.delete("/cards/2")).status).toBe(403);
    expect((await agent.delete("/cards/1")).status).toBe(204);

    expect((await agent.post("/auth/logout")).status).toBe(204);
    expect((await agent.post("/cards").send({ title: "После выхода" })).status).toBe(401);
  });
});
