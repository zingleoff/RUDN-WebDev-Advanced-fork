import { randomUUID } from "node:crypto";
import type { Card } from "../types/card.ts";

let cards: Card[] = [
    {
        id: '1',
        title: 'Card 1',
        isDone: false,
        isUrgent: false
    },
    {
        id: '2',
        title: 'Card 2',
        isDone: false,
        isUrgent: false
    },
    {
        id: '3',
        title: 'Card 3',
        isDone: false,
        isUrgent: false
    },
];

export function getAllCards() {
    return cards;
}

export function createCard(title: string) {
    const newCard: Card = {
        id: randomUUID(),
        title: title.trim(),
        isDone: false,
        isUrgent: false
    };

    cards.push(newCard);

    return newCard;
}

export function deleteCard(id: string) {
    const cardIndex = cards.findIndex(card => card.id === id);

    if (cardIndex === -1) {
        return false;
    }

    cards.splice(cardIndex, 1);

    return true;
}

export function setCardDone(id: string, isDone: boolean) {
    const card = cards.find(card => card.id === id);

    if (!card) {
        return null;
    }

    card.isDone = isDone;

    return card;
}