# Дизайн-токены и автоматизация: Figma → код через Style Dictionary

**Лабораторная работа №16. Вариант 14:** автоматизация генерации дизайн-токенов. Палитра — чёрно-золотая, типографика — serif.

## Описание

Проект продолжает UI-кит из лабораторной работы №10. В этой работе ручное хранение значений дизайна в SCSS заменено единым набором JSON-токенов. На основе JSON Style Dictionary формирует CSS-переменные для светлой и тёмной тем, SCSS-переменные и TypeScript-объект.

Визуальная концепция UI-кита сохранена: чёрный и золотой цвета, светлый оттенок слоновой кости, Playfair Display для заголовков и Lora для основного текста. Компоненты используют семантические CSS-переменные, поэтому цвета темы можно менять без повторной сборки SCSS.

## Стек

- [Vite](https://vite.dev/): dev-сервер, HMR и сборка приложения
- SCSS (Sass): стили UI-компонентов
- [Style Dictionary](https://styledictionary.com/): преобразование JSON-токенов в CSS, SCSS и TypeScript
- JSON (W3C Design Tokens): единый источник значений дизайна
- CSS Custom Properties: применение семантических токенов и переключение тем
- TypeScript: сгенерированный объект токенов
- [Chokidar](https://github.com/paulmillr/chokidar): отслеживание изменений JSON в watch-режиме
- Stylelint: проверка SCSS

## Запуск

Требуется Node.js 20.19+ или 22.12+.

```bash
git clone https://github.com/NikolayUsenko/fifth-term-design-lab16.git
cd fifth-term-design-lab16
npm install
npm run dev
```

При запуске проверяются JSON-токены, выполняется их генерация, после чего стартует Vite. Демо-страница откроется на http://localhost:5173.

## Команды

| Команда | Описание |
|---|---|
| `npm run dev` | Проверка токенов, генерация ресурсов и запуск dev-сервера |
| `npm run build` | Проверка токенов, генерация ресурсов и production-сборка в `dist/` |
| `npm run preview` | Локальный просмотр production-сборки |
| `npm run tokens:validate` | Проверка JSON-файлов токенов |
| `npm run tokens` | Генерация CSS-, SCSS- и TypeScript-файлов |
| `npm run tokens:watch` | Перегенерация токенов при изменении JSON |
| `npm run lint` | Проверка SCSS через Stylelint |
| `npm run lint:fix` | Запуск Stylelint с автоисправлением |

## Структура проекта

```text
├── index.html
├── package.json
├── style-dictionary.config.js     # конфигурации генерации light / dark
├── build-tokens.js                # запуск Style Dictionary и watch-режим
├── validate-tokens.js             # проверка исходных JSON-токенов
├── tokens/
│   ├── core/                      # базовые значения дизайн-системы
│   │   ├── colors.json
│   │   ├── typography.json
│   │   ├── spacing.json
│   │   ├── radius.json
│   │   └── shadows.json
│   └── semantic/                  # семантические цвета тем
│       ├── colors-light.json
│       └── colors-dark.json
└── src/
    ├── main.js                    # логика демо-страницы и переключения темы
    ├── types/
    │   └── tokens.ts              # сгенерированный TypeScript-объект
    └── styles/
        ├── main.scss
        ├── tokens/                # сгенерированные файлы
        │   ├── theme-light.css
        │   ├── theme-dark.css
        │   └── _tokens.scss
        ├── abstracts/
        ├── base/
        ├── components/
        └── layout/
```

## Организация токенов

Исходные значения находятся в `tokens/` и разделены на два уровня:

| Уровень | Назначение | Примеры |
|---|---|---|
| Core | Конкретные значения, не зависящие от темы | `color.gold.400`, `space.md`, `radius.sm`, `font.heading` |
| Semantic | Роли интерфейса и ссылки на базовые токены | `color.primary`, `color.bg`, `color.text` |

Для ссылок между токенами используется синтаксис `{...}`. Например, семантический токен `color.primary` может ссылаться на `{color.gold.500}`. Значения описываются полями `$value` и `$type`.

### Палитра и типографика

| Роль | Светлая тема | Тёмная тема |
|---|---|---|
| Основной акцент | тёмное золото `#b08d2e` | золото `#d4af37` |
| Фон | слоновая кость `#faf7f0` | чёрный `#0d0d0d` |
| Основной текст | графит `#1a1a1a` | кремовый `#f3ead7` |

Для заголовков используется Playfair Display, для основного текста — Lora. В Core также определены шкалы размеров и насыщенности шрифтов, отступы, радиусы и тени.

## Генерация ресурсов

Конфигурация `style-dictionary.config.js` описывает источники токенов и правила вывода для двух тем. Сборщик `build-tokens.js` последовательно запускает конфигурации светлой и тёмной темы.

| Результат | Расположение | Назначение |
|---|---|---|
| CSS светлой темы | `src/styles/tokens/theme-light.css` | Переменные для `:root` и `[data-theme="light"]` |
| CSS тёмной темы | `src/styles/tokens/theme-dark.css` | Переменные для `[data-theme="dark"]` |
| SCSS | `src/styles/tokens/_tokens.scss` | Сгенерированные SCSS-переменные |
| TypeScript | `src/types/tokens.ts` | Типизированный объект `tokens` |

Сгенерированные файлы не редактируются вручную. Источником изменений служат JSON-файлы в папке `tokens/`.

## Темизация и интеграция

Тема задаётся атрибутом `data-theme` на элементе `<html>`. Переключатель в `src/main.js` меняет значение атрибута, а CSS-переменные подставляют значения соответствующей темы.

```html
<html data-theme="light">
```

```css
:root, [data-theme="light"] { --color-bg: #faf7f0; }
[data-theme="dark"] { --color-bg: #0d0d0d; }
```

Сгенерированные таблицы стилей подключаются в `src/styles/main.scss`. Компоненты UI-кита используют семантические переменные, например `--color-primary`, `--color-bg`, `--color-text` и `--color-primary-hover`. Поэтому один и тот же компонент сохраняет структуру и поведение в обеих темах.

## Автоматизация и проверка

Перед сборкой можно отдельно проверить корректность исходных JSON-файлов:

```bash
npm run tokens:validate
```

Генерация ресурсов выполняется командой:

```bash
npm run tokens
```

Для автоматической пересборки при изменении токенов используется watch-режим:

```bash
npm run tokens:watch
```

После изменения файла в `tokens/` Chokidar обнаруживает событие и запускает повторную генерацию. Для итоговой проверки приложения выполняется `npm run build`.

## Скриншоты

### Тёмная тема
![](screenshots/dark.jpg)

### Светлая тема
![](screenshots/light.jpg)

---
Проект выполнен в рамках дисциплины «UX/UI дизайн».
