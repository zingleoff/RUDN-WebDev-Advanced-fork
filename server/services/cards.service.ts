import * as cardsRepository from "../repositories/cards.repository.ts";
import type { Card } from "../types/card.ts";

// Временно, до темы 6: пока входа нет, все карточки создаёт один и тот же пользователь.
// Это id пользователя из seed.sql — после npm run db:reset он всегда равен 1.
const CURRENT_USER_ID = 1;

export async function getAllCards(hideDone = false): Promise<Card[]> {
    return cardsRepository.findAll(hideDone);
}

export async function createCard(title: string): Promise<Card> {
    return cardsRepository.create(title.trim(), CURRENT_USER_ID);
}

export async function deleteCard(id: number): Promise<boolean> {
    return cardsRepository.deleteById(id);
}

export async function setCardDone(id: number, isDone: boolean): Promise<Card | null> {
    return cardsRepository.setDone(id, isDone);
}
