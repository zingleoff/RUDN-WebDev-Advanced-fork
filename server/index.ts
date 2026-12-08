import { app } from "./app.ts";

app.listen(3001, () => {
  if (process.env.NODE_ENV !== "test") {
    console.log("Сервер запущен на http://localhost:3001");
  }
});
