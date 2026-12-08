import { Router } from "express";
import { register } from "../controllers/auth.controller.ts";
import { validateCredentials } from "../middlewares/validateCredentials.ts";

export const authRouter = Router();

authRouter.post("/register", validateCredentials, register);
