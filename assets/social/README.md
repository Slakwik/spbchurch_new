# Social cards

Векторные карточки для постинга в Telegram, VK и т.п. Формат — 1080×1350 (4:5, оптимально для feed-а).

## Файлы
- `events-may-2026.svg` — расписание событий мая 2026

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
