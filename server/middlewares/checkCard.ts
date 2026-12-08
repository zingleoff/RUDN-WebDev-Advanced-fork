import type { NextFunction, Request, Response } from "express";

export function checkCard(
    req: Request,
    res: Response, 
    next: NextFunction
) {
    const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";

    if (!title) {
        res.status(400).json({ error: "Название карточки не может быть пустым" });
        return;
    }

    req.body.title = title;
    next();
}
