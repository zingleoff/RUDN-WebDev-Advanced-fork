import { Router } from "express";
import { get, post, remove } from "../controllers/cards.controller.ts";
import { checkCard } from "../middlewares/checkCard.ts";
import { checkId } from "../middlewares/checkId.ts";

export const cardsRouter = Router();

cardsRouter.get('/cards', get);

cardsRouter.post(
    '/cards', 
    checkCard,
    post
);

cardsRouter.delete('/cards/:id', checkId, remove);
