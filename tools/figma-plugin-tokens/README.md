# Token AutoLayout Builder

Власний Figma-плагін (development, не для маркетплейсу) для Yaryna/ICDF-проєктів.
Замінює одноразові Scripter-скрипти: будує auto-layout блоки і прив'язує кольори
до Figma Variables (колекція "Tokens"), а не пише сирий hex.

## Встановлення (Figma desktop)

1. Figma desktop → меню **Plugins → Development → Import plugin from manifest…**
2. Вибрати `manifest.json` із цієї папки.
3. Запускати: **Plugins → Development → Token AutoLayout Builder**.

## Що робить

- **Build** — будує готові preset-блоки (Card, Button, Stat row) або довільний
  JSON-опис auto-layout дерева (`type`, `layout.mode/gap/padding/...`, `fill`,
  `children`). Кольори вказуються назвою токена (`"fill": "orange"`), плагін сам
  прив'язує `boundVariables` замість запису RGB.
- **Sync** — проходить по виділенню (або всій сторінці, якщо нічого не виділено)
  і для кожного SOLID-фону/обведення, що збігається з кольором із SEED-палітри
  (та сама, що в `figma-build-*.js`), замінює сирий колір на прив'язку до
  відповідної Variable. Корисно, щоб "доприв'язати" старі екрани, зібрані
  попередніми скриптами.
- **Tokens** — створює/перевикористовує колекцію Variables "Tokens" і показує
  поточні значення. Якщо колекція з такою назвою вже існує у файлі — нові
  variables не дублюються, додаються лише відсутні.

## Обмеження

- Потребує Figma desktop з підтримкою Variables API (сучасні версії — ОК).
- SEED-палітра захардкоджена в `code.js` (та сама, що в build-скриптах). Якщо
  потрібен інший набір токенів — редагувати об'єкт `SEED` на початку файлу.
- DSL не підтримує `INSTANCE`-вузли (інстанси існуючих компонентів) — лише
  FRAME/TEXT. Додати легко за потреби.
