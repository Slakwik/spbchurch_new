# Social cards

Векторные карточки для постинга в Telegram, VK и т.п. Формат — 1080×1620 (3:4.5).

## Файлы
- `events-may-2026.svg` — векторный оригинал (для редактирования)
- `events-may-2026.png` — PNG-рендер (можно постить сразу)

## Как использовать

SVG напрямую в Telegram не покажется — нужно конвертировать в PNG/JPEG.

**Вариант 1 — браузер:**
1. Открыть SVG в Chrome/Firefox
2. Скриншот или Save → Print → Save as PDF → screenshot

**Вариант 2 — Inkscape:**
```bash
inkscape events-may-2026.svg --export-type=png --export-width=1080
```

**Вариант 3 — онлайн:**
cloudconvert.com / svgtopng.com

**Шрифты:** SVG использует Google Fonts (Newsreader, Onest, JetBrains Mono) через `@import`. В браузере подгрузятся автоматически. При офлайн-конвертации (rsvg-convert и т.п.) — нужны системные fallback-шрифты, картинка получится с серифом/санс-серифом по умолчанию.
