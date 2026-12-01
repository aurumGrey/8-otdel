# 8 отдел АН ДомРил — публичная витрина

Сайт: https://aurumgrey.github.io/8-otdel/

Статический сайт на Quartz v4.5.2 (GitHub Pages, только чтение).

Полезные страницы:
- https://aurumgrey.github.io/8-otdel/ — главная
- https://aurumgrey.github.io/8-otdel/Граф — граф на весь экран
- https://aurumgrey.github.io/8-otdel/Дашборд — цифры и интерактивный граф
- https://aurumgrey.github.io/8-otdel/Canvas — интерактивные схемы
- https://aurumgrey.github.io/8-otdel/Аналитика-продаж/Отчёт — отчёт по сделкам

Решение владельца: опубликованы карточки агентов (включая контакты), объекты, застройщики, аналитика, суммы, сводки, выплаты и номера лидов. Единственное исключение: ФИО клиентов в сделках скрыты.

Деплой: push в `main` запускает GitHub Actions. Обновление контента — скриптом `/workspace/vault-public/scripts/refresh_and_deploy.sh` из маскированной копии vault (не из рабочего хранилища напрямую).
