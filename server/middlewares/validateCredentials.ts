import type { NextFunction, Request, Response } from "express";

export function validateCredentials(req: Request, res: Response, next: NextFunction) {
  const email = typeof req.body.email === "string" ? req.body.email.trim() : "";
  const password = typeof req.body.password === "string" ? req.body.password : "";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) {
    res.status(400).json({ error: "Некорректная почта или пароль короче восьми символов" });
    return;
  }

  req.body.email = email;
  next();
}
