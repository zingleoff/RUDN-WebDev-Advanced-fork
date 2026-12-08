import type { NextFunction, Request, Response } from "express";

export function errorHandler(
    error: unknown,
    _req: Request,
    res: Response,
    next: NextFunction
) {
    if (res.headersSent) {
        next(error);
        return;
    }

    if (process.env.NODE_ENV !== "test") {
        console.error(error);
    }

    res.status(500).json({ error: "Внутренняя ошибка сервера" });
}
