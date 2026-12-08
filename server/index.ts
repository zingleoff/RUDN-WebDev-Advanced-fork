import express from 'express';
import cors from 'cors';
import { cardsRouter } from './routes/cards.router.ts';
import { authRouter } from './routes/auth.routes.ts';
import { errorHandler } from './middlewares/errorHandler.ts';

const app = express();

app.use(express.json());
app.use(cors());

app.use("/auth", authRouter);
app.use(cardsRouter);

app.use((_req, res) => {
    res.status(404).json({ error: 'Такого пути нет' });
});

app.use(errorHandler);

app.listen(3001, () => {
    console.log('Сервер запущен на http://localhost:3001');
});
