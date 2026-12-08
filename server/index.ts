import express from 'express';
import cors from 'cors';
import { cardsRouter } from './routes/cards.router.ts';

const app = express();

app.use(express.json());
app.use(cors());

app.use(cardsRouter);

app.listen(3001, () => {
    console.log('Сервер запущен на http://localhost:3001');
});
