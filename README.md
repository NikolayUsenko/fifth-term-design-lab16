# UI-кит на SCSS: компонентный подход, токены и темизация

**Лабораторная работа №10. Вариант 14:** UI-кит «Люкс» (чёрно-золотая палитра, шрифты с засечками)

## Описание

Библиотека переиспользуемых UI-компонентов на SCSS с демо-страницей (style guide). Визуальный язык кита: чёрный и золото, шрифты с засечками (Playfair Display для заголовков, Lora для текста), строгие углы (радиус 2-4 px), кнопки и подписи в верхнем регистре с разреженными буквами.

Проект собран на Vite. Стили написаны по архитектуре 7-1 с БЭМ-неймингом. Все цвета заданы дизайн-токенами, а тёмная и светлая темы переключаются через CSS-переменные без пересборки SCSS.

## Стек

- [Vite](https://vite.dev/): сборка, dev-сервер, HMR
- SCSS (Sass): переменные, миксины, функции, плейсхолдеры, партиалы
- CSS-переменные: роли цветов и темизация (light / dark)
- БЭМ: именование классов
- PostCSS + Autoprefixer: вендорные префиксы
- Stylelint (`stylelint-config-standard-scss`): проверка стиля SCSS и БЭМ-классов

## Запуск

Требуется Node.js 20.19+ или 22.12+.

```bash
git clone <ссылка на репозиторий>
cd <папка проекта>
npm install
npm run dev
```

Демо-страница откроется на http://localhost:5173.

## Команды

| Команда | Описание |
|---|---|
| `npm run dev` | Dev-сервер с HMR |
| `npm run build` | Продакшен-сборка в `dist/` |
| `npm run preview` | Просмотр собранной версии |
| `npm run lint` | Проверка SCSS через Stylelint |
| `npm run lint:fix` | Проверка с автоисправлением |

## Структура проекта

```
├── index.html               # демо-страница (style guide)
├── postcss.config.js
├── .stylelintrc.json
└── src/
    ├── main.js              # модалка, переключатель темы
    └── styles/
        ├── main.scss        # точка входа, подключает все партиалы
        ├── abstracts/       # токены, функции, миксины, плейсхолдеры
        ├── base/            # reset, типографика
        ├── components/      # button, field, checkbox, card, badge, alert, modal, tooltip
        └── layout/          # стили демо-страницы
```

## Дизайн-токены

Токены разделены на два уровня (`abstracts/_tokens.scss`):

| Уровень | Что хранит | Пример |
|---|---|---|
| SCSS-переменные | Сырые значения | `$color-gold-400: #d4af37` |
| CSS-переменные | Роли, которые переопределяет тема | `--color-primary`, `--color-bg`, `--color-text` |

Компоненты используют **только CSS-переменные**, поэтому смена темы не требует пересборки.

### Палитра

| Роль | Светлая тема | Тёмная тема |
|---|---|---|
| Основной (primary) | тёмное золото `#b08d2e` | золото `#d4af37` |
| Фон | слоновая кость `#faf7f0` | чёрный `#0d0d0d` |
| Текст | графит `#1a1a1a` | кремовый `#f3ead7` |

Также заданы статусные цвета (success, warning, error), тени (`--shadow-sm/md/lg`) и шрифты (`--font-heading`, `--font-body`).

## Темизация

Тема переключается атрибутом `data-theme` на `<html>`. Выбор сохраняется в `localStorage`, по умолчанию включена тёмная тема.

```scss
:root { --color-bg: #faf7f0; }
[data-theme="dark"] { --color-bg: #0d0d0d; }
```

## Миксины, функции и плейсхолдеры

| Тип | Что есть |
|---|---|
| Функции | `rem()`, `em()`, `darken-color()`, `lighten-color()`, `alpha-color()`, `fluid()` |
| Миксины | `flex()`, `flex-center`, `flex-between`, `respond-to()`, `transition()`, `focus-ring`, `truncate()`, `visually-hidden` |
| Плейсхолдеры | `%flex-center`, `%focus-visible`, `%card-base`, `%interactive` |

Функция `fluid()` используется для плавного размера заголовков: например, `h1` масштабируется от 28 px на мобильном до 48 px на десктопе.

## Компоненты

| Компонент | Класс | Варианты и состояния |
|---|---|---|
| Кнопка | `.btn` | `--primary`, `--secondary`, `--ghost`, `--danger`, `--sm`, `--lg`, `--full`, `--loading`, `:disabled` |
| Поле ввода | `.field` | `__label`, `__input`, `__hint`, `__error`, `--error`, `--disabled` |
| Чекбокс | `.checkbox` | выбран / не выбран, focus-visible |
| Радиокнопка | `.radio` | выбрана / не выбрана, focus-visible |
| Карточка | `.card` | `--horizontal`, `--compact`, `--featured` |
| Бейдж | `.badge` | `--success`, `--warning`, `--error`, `--info`, `--lg` |
| Алерт | `.alert` | `--success`, `--error`, `--warning`, `--info` |
| Модальное окно | `.modal` | `--open`, закрытие по крестику, фону и Esc |
| Тултип | `.tooltip` | на чистом CSS, работает по hover и с клавиатуры |

## Демо-страница

`index.html` содержит все компоненты со всеми вариантами и состояниями: палитру, типографику, тени, кнопки, поля, чекбоксы и радио, бейджи, алерты, карточки, тултип и модальное окно. Страница служит одновременно документацией и тестовой площадкой.

## Адаптивность

Подход mobile-first, брейкпоинты задаются миксином `respond-to()`:

| Брейкпоинт | Ширина |
|---|---|
| `mobile` | 480 px |
| `tablet` | 768 px |
| `laptop` | 1024 px |
| `desktop` | 1280 px |

Сетки демо-страницы построены на `auto-fit` / `minmax()` и перестраиваются без горизонтального скролла.

## Stylelint

Конфигурация `.stylelintrc.json` расширяет `stylelint-config-standard-scss` и добавляет правила:

- `selector-class-pattern`: проверка БЭМ-нейминга (`block__element--modifier`);
- `scss/at-mixin-pattern` и `scss/dollar-variable-pattern`: kebab-case для миксинов и переменных;
- `max-nesting-depth: 3` и `selector-max-compound-selectors: 3`: ограничение вложенности.

Проверка: `npm run lint`. Ошибок нет.

## Скриншоты

### Тёмная тема
![](screenshots/dark.jpg)

### Светлая тема
![](screenshots/light.jpg)

---
Проект выполнен в рамках дисциплины "UX/UI дизайн"
