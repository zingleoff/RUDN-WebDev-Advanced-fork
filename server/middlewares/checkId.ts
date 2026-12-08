import type { NextFunction, Request, Response } from "express";

export function checkId(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: "Некорректный идентификатор карточки" });
        return;
    }

    next();
}
