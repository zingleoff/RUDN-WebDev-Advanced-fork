import { createCard, deleteCard, getAllCards, setCardDone } from "../services/cards.service.ts";
import type { Request, Response } from "express";

export async function get(_req: Request, res: Response) {
    const ourCards = await getAllCards();

    res.json(ourCards);
}

export async function post(req: Request, res: Response) {
    const title = req.body.title;
    const newCard = await createCard(title);

    res.status(201).json(newCard);
}

export async function remove(req: Request, res: Response) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: "Некорректный идентификатор карточки" });
        return;
    }

    const isDeleted = await deleteCard(id);

    if (!isDeleted) {
        res.status(404).json({ error: "Карточка не найдена" });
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
