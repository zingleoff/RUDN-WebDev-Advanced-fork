const workingUrl = process.env.DATABASE_URL;

if (!workingUrl) {
  throw new Error("DATABASE_URL не задан для тестового запуска");
}

process.env.DATABASE_URL = workingUrl.includes("/kanban_test")
  ? workingUrl
  : workingUrl.replace(/\/kanban(?:\?|$)/, "/kanban_test");

if (!process.env.DATABASE_URL.includes("/kanban_test")) {
  throw new Error("Тесты запрещено запускать не на базе kanban_test");
}

process.env.JWT_SECRET = "тестовый-секрет-он-же-не-настоящий";
