## Why

У карточки есть признак «выполнено», но поставить его с доски невозможно: значение приходит с сервера и не меняется. Фильтр выполненных карточек из-за этого почти бесполезен.

## What Changes

- На карточке появляется флажок, который ставит и снимает отметку выполнения.
- Отметка сохраняется на сервере отдельным эндпоинтом `PATCH /cards/:id/done`.
- Неверное значение `isDone` отклоняется middleware с кодом `400`.
- Несуществующая карточка отвечает `404`; решение об этом принимает контроллер.

## Capabilities

### New Capabilities

- `card-done`: изменение и сохранение отметки выполнения карточки.

### Modified Capabilities

## Impact

- `server/routes/cards.router.ts`;
- `server/middlewares/checkDone.ts`;
- `server/controllers/cards.controller.ts`;
- `server/services/cards.service.ts`;
- `client/src/api/cards.ts`, `BoardCard`, `BoardColumn`, `App`.
