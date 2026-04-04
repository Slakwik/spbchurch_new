# Сайт церкви ЕХБ «Преображение»

Сайт евангельской церкви христиан-баптистов «Преображение», Санкт-Петербург.

**Технологии:** Jekyll 4.4.1, чистый CSS, vanilla JS

## Структура

### Страницы
- `index.html` — главная
- `about.html` — о церкви
- `mission.html` — миссия
- `events.html` — расписание событий
- `sermons.html` — аудиопроповеди (с плеером, поиском и фильтрацией)
- `videos.html` — видеопроповеди (Rutube)
- `streams.html` — трансляции богослужений (Rutube)
- `easter.html` — страница о Воскресении Христа
- `radio.html` — христианское радио (отдельный дизайн)

### Данные (`_data/`)
- `sermons.yml` — аудиопроповеди
- `videos.yml` — видеопроповеди
- `streams.yml` — трансляции

### Обновление данных

**Проповеди (аудио):**
Источник: `https://spbchurch.ru/assets/podcast.yaml`
Аудиофайлы: `https://station.spbchurch.ru/sermons/`

**Видеопроповеди:**
Плейлист Rutube: `https://rutube.ru/plst/483851`

**Трансляции:**
Плейлист Rutube: `https://rutube.ru/plst/33088`

## Запуск локально

```bash
bundle install
bundle exec jekyll serve
```
