# Keepsake: landing (Vite + Pug + SCSS)

Лендінг цифрової агенції Keepsake з лабораторної роботи №7 (завдання 4), перенесений на професійний робочий процес: Pug, модульний SCSS, PostCSS, сучасні формати зображень і автоматичний контроль якості коду.

**Демо:** https://lesenkodasa33-gif.github.io/landing-keepsake-vite/

## Вимоги до середовища

- Node.js LTS, версія 20 або новіша (`node -v`)
- npm (`npm -v`)
- Git

## Команди

````bash
git clone https://github.com/lesenkodasa33-gif/landing-keepsake-vite.git
cd landing-keepsake-vite
npm install


| Команда | Що робить |
| --- | --- |
| `npm run dev` | Dev-сервер з автооновленням (`http://localhost:5173/`) |
| `npm run build` | Продакшн-збірка в `dist/` (мініфікація CSS, хешовані імена файлів) |
| `npm run preview` | Перегляд збірки (`http://localhost:4173/landing-keepsake-vite/`) |
| `npm run format` | Форматування всіх файлів Prettier |
| `npm run lint` | Stylelint для SCSS і перевірка форматування Prettier |
| `npm run images` | Генерація AVIF, WebP і JPEG у двох ширинах із `src/assets/images-src` |

## Структура проєкту

```text
landing-keepsake-vite/
├── .github/workflows/deploy.yml   # збірка й публікація на GitHub Pages
├── .husky/pre-commit              # запускає lint-staged перед комітом
├── scripts/images.js              # оптимізація зображень (sharp)
├── src/
│   ├── assets/
│   │   ├── icons/                 # SVG-іконки (підключаються через include)
│   │   ├── images-src/            # вихідні PNG
│   │   └── images/                # AVIF, WebP, JPEG у двох ширинах
│   ├── components/                # header, footer, logo, navigation
│   │   └── sections/              # hero, works, cta, services, stats, clients, journal
│   ├── data/                      # дані секцій (масиви об'єктів)
│   ├── includes/                  # fonts, meta
│   ├── layouts/main.pug           # базовий макет
│   ├── mixins/                    # Pug-міксини
│   ├── pages/index.pug            # сторінка
│   └── styles/
│       ├── abstracts/             # змінні, функції, міксини, брейкпоінти
│       ├── base/                  # :root, reset, типографіка, утиліти
│       ├── layout/                # контейнер, header, footer, секції сторінки
│       ├── components/            # один БЕМ-блок: один файл
│       └── main.scss              # єдина точка входу
├── .browserslistrc
├── .prettierrc
├── .stylelintrc.json
├── postcss.config.js
└── vite.config.js
````

## Архітектура

### Pug

- `layouts/main.pug` містить блоки `meta`, `title`, `fonts`, `styles`, `data`, `header`, `content`, `footer`, `scripts`. Сторінка `pages/index.pug` успадковує його через `extends` і перевизначає блоки; `append` додає `description` та Open Graph до `meta` і підключення шрифтів до `styles`.
- Шапка, футер і кожна секція окремі файли, які підключаються через `include`.
- Повторюваний вміст (навігація, категорії фільтра, роботи, послуги, статистика, клієнти, журнал, колонки футера, соцмережі) лежить у `src/data/` як масиви об'єктів і виводиться через `each`.
- Міксини: `+btn` (модифікатори через `case`, `&attributes`, `block`), `+icon` (вибір SVG через `case`), `+picture` (`<picture>` з AVIF, WebP і JPEG, `srcset`, `sizes`), `+work-card`, `+section-heading` (приймає вкладений вміст через `block`).
- Фільтр портфоліо працює без JavaScript: радіокнопки й чипси генеруються з масиву категорій, а CSS ховає картки через `:checked ~`.

### SCSS

- Лише `@use` і `@forward`, кожна папка має `index.scss`, `main.scss` єдина точка входу.
- Кольори й шрифти оголошено як SCSS-map-и; з них через `@each` генеруються CSS custom properties в `:root`, а в компонентах використовується `var(--color-…)`.
- Міксин `mq($bp)` бере значення з map-а `$breakpoints` і містить лише `min-width` (mobile first). Також є функція `rem()` на `math.div` і міксини `visually-hidden`, `focus-ring($color: …)`, `center-box`, `filter-active`.
- БЕМ через `&__` і `&--`, вкладеність не глибша за 3 рівні, без `id` у селекторах і без `!important`.

## Використані інструменти

| Інструмент                                   | Для чого                                                     |
| -------------------------------------------- | ------------------------------------------------------------ |
| Vite                                         | Збирання, dev-сервер, мініфікація CSS                        |
| Vituum + `@vituum/vite-plugin-pug`           | Компіляція Pug у HTML                                        |
| Sass (Dart Sass)                             | Препроцесор для стилів                                       |
| PostCSS + Autoprefixer                       | Вендорні префікси під браузери з Browserslist                |
| sharp                                        | Генерація AVIF, WebP, JPEG у кількох ширинах                 |
| Prettier + `@prettier/plugin-pug`            | Єдине форматування коду, зокрема `.pug`                      |
| Stylelint + `stylelint-config-standard-scss` | Перевірка SCSS, БЕМ-патерн для класів, обмеження вкладеності |
| husky + lint-staged                          | Перевірка змінених файлів перед кожним комітом               |
| GitHub Actions                               | Автоматична збірка та публікація на GitHub Pages             |

Усі збиральні інструменти лежать у `devDependencies`: вони потрібні лише для збирання, у готовий `dist` не потрапляють.

## Цільові браузери

Описані в `.browserslistrc`, їх використовує Autoprefixer:

```text
last 2 Chrome versions
last 2 Firefox versions
last 2 Edge versions
last 2 Safari versions
last 2 iOS versions
```

## Оптимізація: до і після

### Зображення

Приклад для однієї роботи (`work-01`, ширина 358 px):

| Формат          | Розмір | Відносно PNG |
| --------------- | -----: | -----------: |
| PNG (вихідник)  | 8,1 КБ |         100% |
| JPEG (запасний) | 4,6 КБ |          57% |
| AVIF            | 2,2 КБ |          27% |
| WebP            | 2,1 КБ |          26% |

Усі зображення разом (кожен формат у двох ширинах):

| Набір                        | Файлів |  Розмір |
| ---------------------------- | -----: | ------: |
| PNG-вихідники (13 зображень) |     13 | 72,2 КБ |
| JPEG                         |     26 | 74,3 КБ |
| WebP                         |     26 | 33,7 КБ |
| AVIF                         |     26 | 34,7 КБ |

Файлів у наборах WebP, AVIF і JPEG удвічі більше, бо кожне зображення є у двох ширинах (`srcset`); браузер завантажує лише один файл потрібного формату й розміру. Для таких малих і простих зображень WebP і AVIF мають майже однаковий розмір.

### CSS і HTML

|                                                            |  Розмір |   Gzip |
| ---------------------------------------------------------- | ------: | -----: |
| CSS лабораторної №7 (без мініфікації)                      | 13,9 КБ | 2,5 КБ |
| CSS цієї роботи після `npm run build` (мініфікований Vite) | 14,2 КБ | 2,8 КБ |
| `index.html` після збірки                                  | 22,8 КБ | 4,3 КБ |

Розмір CSS майже не змінився: нове CSS-вікно додало CSS-фільтр на `:checked`, стани `:focus-visible` і mobile-first медіазапити, а мініфікація тільки компенсувала ці додавання. Виграш цієї роботи не в розмірі CSS, а в підтримці коду (модулі, змінні, БЕМ, автоматичні перевірки).

## Публікація

Сторінка публікується на GitHub Pages через GitHub Actions при кожному пуші в `main`. У `vite.config.js` для збірки задано `base: '/landing-keepsake-vite/'`, інакше стилі й зображення не завантажаться з підшляху. Папка `dist` у репозиторій не комітиться.
