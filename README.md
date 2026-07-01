# Ярина School — клікабельний прототип

Статичний HTML/CSS/JS прототип для демо клієнту. Без збірки, без залежностей —
кожна сторінка самодостатній `.html` файл зі своїми стилями/скриптами.

## Як запустити локально

Просто відкрити `index.html` у браузері, або піднятти будь-який статичний
сервер у корені репо, наприклад:

```bash
npx serve .
# або
python3 -m http.server 8080
```

Точка входу: **`index.html`** — головна сторінка з картками ролей.

## Структура / ролі

### Admin
- `index.html` — головна (навігація по ролях)
- `admin-new-student.html` — створення нового учня
- `admin-student-profile.html` — профіль учня

### Parent (батьки)
- `parent-dashboard.html` — дашборд батьків
- `parent-payments.html` — оплати

### Products
- `products.html` — каталог курсів / кошик

### User (учень/батько) — golden path, 9 екранів
Наскрізний сценарій: **Вхід → Головна → Розклад → Чати → Сповіщення →
Контент уроку → Тест → Аудіювання → Оцініть заняття**

- `user-login.html` — вхід
- `user-home.html` — головна учня
- `user-schedule.html` — розклад
- `user-chats.html` — чати
- `user-notifications.html` — сповіщення
- `user-lesson-content.html` — контент уроку
- `user-test.html` — тест
- `user-listening.html` — аудіювання (+ оцінка заняття)

Спека дизайну цього флоу: `FIGMA-SPEC-user-golden-path.md`.

## Документація

- `FIGMA-SPEC-admin-student-profile.md` — спека екрана "Профіль учня (Адмін)"
- `FIGMA-SPEC-user-golden-path.md` — спека golden path ролі User
- `tools/README.md` — довідник по одноразових Figma-скриптах, що не є
  частиною прототипу (не деплояться, не підключаються до сторінок)

## Деплой

Прототип статичний, без build-кроку — деплой = публікація кореня репо
(`index.html` як entry point) на будь-якому статичному хостингу.
