import { createCard, deleteCard, getAllCards, setCardDone } from "../services/cards.service.ts";
import type { Request, Response } from "express";

export function get(req: Request, res: Response) {
    const ourCards = getAllCards();
    
    res.json(ourCards);
}

export function post(req: Request, res: Response) {
    const title = req.body.title;
    const newCard = createCard(title);

    res.status(201).json(newCard);
}

export function remove(req: Request, res: Response) {
    const id = req.params.id;

    const isDeleted = deleteCard(id);

    if (!isDeleted) {
        res.status(404).json({ error: "Карточка не найдена" });
    } else {
        res.sendStatus(204);
    }
}

export function markDone(req: Request, res: Response) {
    const card = setCardDone(req.params.id, req.body.isDone);

    if (!card) {
        res.status(404).json({ error: "Карточка не найдена" });
        return;
    }

    res.json(card);
}