import { Router } from "express";
import { login, logout, register } from "../controllers/auth.controller.ts";
import { validateCredentials } from "../middlewares/validateCredentials.ts";

export const authRouter = Router();

authRouter.post("/register", validateCredentials, register);
authRouter.post("/login", validateCredentials, login);
authRouter.post("/logout", logout);
