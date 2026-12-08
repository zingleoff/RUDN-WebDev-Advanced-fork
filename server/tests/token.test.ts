import { describe, expect, it } from "vitest";
import { createToken, readToken } from "../token.ts";

describe("JWT", () => {
  it("createToken подписывает id и роль", () => {
    const payload = readToken(createToken(7, "moderator"));

    expect(payload.sub).toBe("7");
    expect(payload.role).toBe("moderator");
  });

  it("readToken rejects invalid token", () => {
    expect(() => readToken("invalid-token")).toThrow();
  });
});
