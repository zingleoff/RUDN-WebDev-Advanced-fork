import { createCard, deleteCard, getAllCards, setCardDone } from "../services/cards.service.ts";
import type { Request, Response } from "express";
import type { AuthRequest } from "../middlewares/requireAuth.ts";

export async function get(req: Request, res: Response) {
    const hideDoneParam = req.query.hideDone;

    if (hideDoneParam !== undefined && hideDoneParam !== "true" && hideDoneParam !== "false") {
        res.status(400).json({ error: "Параметр hideDone должен быть true или false" });
        return;
    }

    const hideDone = hideDoneParam === "true";
    const ourCards = await getAllCards(hideDone);

    res.json(ourCards);
}

export async function post(req: Request, res: Response) {
    const title = req.body.title;
    const user = (req as AuthRequest).user;

    if (!user) {
        res.status(401).json({ error: "Требуется вход" });
        return;
    }

    const newCard = await createCard(title, user.id);

    res.status(201).json(newCard);
}

export async function remove(req: Request, res: Response) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: "Некорректный идентификатор карточки" });
        return;
    }

    const user = (req as AuthRequest).user;

    if (!user) {
        res.status(401).json({ error: "Требуется вход" });
        return;
    }

    const result = await deleteCard(id, user.id, user.role);

    if (result === "not-found") {
        res.status(404).json({ error: "Карточка не найдена" });
        return;
    }

    if (result === "forbidden") {
        res.status(403).json({ error: "Нет прав для удаления карточки" });
        return;
    }

    res.sendStatus(204);
}

export async function markDone(req: Request, res: Response) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: "Некорректный идентификатор карточки" });
        return;
    }

    const card = await setCardDone(id, req.body.isDone);

    if (!card) {
        res.status(404).json({ error: "Карточка не найдена" });
        return;
    }

    res.json(card);
}
