import * as cardsRepository from "../repositories/cards.repository.ts";
import type { Card } from "../types/card.ts";

export async function getAllCards(hideDone = false): Promise<Card[]> {
    return cardsRepository.findAll(hideDone);
}

export async function createCard(title: string, ownerId: number): Promise<Card> {
    return cardsRepository.create(title.trim(), ownerId);
}

export type DeleteCardResult = "ok" | "not-found" | "forbidden";

export async function deleteCard(
    id: number,
    userId: number,
    role: "user" | "moderator",
): Promise<DeleteCardResult> {
    const ownerId = await cardsRepository.findOwnerId(id);

    if (ownerId === null) {
        return "not-found";
    }

    if (role !== "moderator" && ownerId !== userId) {
        return "forbidden";
    }

    return await cardsRepository.deleteById(id) ? "ok" : "not-found";
}

export async function setCardDone(id: number, isDone: boolean): Promise<Card | null> {
    return cardsRepository.setDone(id, isDone);
}
