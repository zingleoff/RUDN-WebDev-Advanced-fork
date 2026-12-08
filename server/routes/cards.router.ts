import { Router } from "express";
import { get, markDone, post, remove } from "../controllers/cards.controller.ts";
import { checkCard } from "../middlewares/checkCard.ts";
import { checkDone } from "../middlewares/checkDone.ts";
import { checkId } from "../middlewares/checkId.ts";

export const cardsRouter = Router();

cardsRouter.get('/cards', get);

cardsRouter.post(
    '/cards', 
    checkCard,
    post
);

cardsRouter.patch('/cards/:id/done', checkId, checkDone, markDone);

cardsRouter.delete('/cards/:id', checkId, remove);
