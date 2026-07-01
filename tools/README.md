# tools/

Допоміжні матеріали, які **не є частиною прототипу** і не завантажуються жодною
HTML-сторінкою. Залишені в репо для довідки / повторного використання при
подальшій роботі з Figma-файлом дизайну, а не для деплою.

## figma-scripter-scripts/

Одноразові JS-скрипти, які запускались вручну **всередині Figma** (через
плагін Scripter або аналогічний "Run JavaScript" плагін), щоб згенерувати
фрейми дизайну (auto-layout, кольори, текст) для конкретних екранів:

- `figma-build-admin-student-profile.js` — екран "Профіль учня (Адмін)"
- `figma-build-all.js` — зведений генератор кількох екранів одразу
- `figma-build-components.js` — базові компоненти (кнопки, картки тощо)
- `figma-build-parent-dashboard.js` — дашборд батьків
- `figma-build-parent-payments.js` — оплати батьків
- `figma-dump-node.js` — витягнути структуру ноди з Figma у JSON (діагностика)
- `figma-inventory.js` — інвентаризація нод/стилів у файлі
- `figma-learning-improved.js` — навчальний/тренувальний генератор екрана

Ці скрипти вже виконали свою роль — відповідні екрани в Figma існують і
HTML-верстка (`admin-student-profile.html`, `parent-dashboard.html`,
`parent-payments.html` тощо) вже зроблена на їх основі вручну. Вони **не
підключаються** до жодної сторінки прототипу (`grep` по `*.html` не знаходить
жодного `<script src>` на ці файли) — прототип працює без них.

`figsvg-export/` — SVG-іконки, витягнуті з Figma під час верстки цих екранів
(довідковий матеріал, не референсяться з `*.html`).

Тримати як історичний / repeatable-процес довідник: якщо знадобиться
згенерувати ще один екран у тому ж стилі — можна взяти один з цих файлів як
шаблон.

## figma-plugin-tokens/

Окремий (власний, development-only) Figma-плагін "Token AutoLayout Builder",
що замінює одноразові Scripter-скрипти вище: будує auto-layout блоки і
прив'язує кольори до Figma Variables замість сирого hex. Деталі — у
`figma-plugin-tokens/README.md`. Встановлюється в Figma desktop через
**Plugins → Development → Import plugin from manifest…**, не стосується
збірки/деплою цього HTML-прототипу.
