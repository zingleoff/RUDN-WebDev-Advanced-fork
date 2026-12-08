import type { NextFunction, Request, Response } from "express";
import { readToken } from "../token.ts";
import type { Role } from "../types/user.ts";

export type AuthRequest = Request & {
  user?: { id: number; role: Role };
};

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.token;

  if (typeof token !== "string") {
    res.status(401).json({ error: "Требуется вход" });
    return;
  }

  try {
    const payload = readToken(token);
    (req as AuthRequest).user = { id: Number(payload.sub), role: payload.role };
    next();
  } catch {
    res.status(401).json({ error: "Требуется вход" });
  }
}
