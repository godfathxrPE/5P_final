# Заметки вне scope спринтов

## Спринт 1

- **Multiple lockfiles warning.** Next.js видит `~/package-lock.json` выше по дереву и
  выбирает его корнем workspace вместо `~/Desktop/5P_final/package-lock.json`. Билд
  и dev работают, но на каждый запуск выводится warning. Решение — либо удалить
  лишний `~/package-lock.json` (если он ничей), либо явно задать
  `turbopack.root` в `next.config.ts`. Отложено до отдельного решения по
  workspace.
- **Версия Next.js — 16.2.6**, не 15.x как было в плане спринта. `params` остались
  Promise, синтаксис страницы совместим, нюансов не выявлено.
- **npm naming restriction.** `create-next-app` запрещает заглавные буквы в имени
  пакета, поэтому проект был сгенерирован во временной папке `/tmp/5p-final-tmp` и
  перенесён в `~/Desktop/5P_final/`. В `package.json` имя пакета — `5p-final`
  (lowercase), название папки сохранено с заглавной P.
