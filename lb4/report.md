# Лабораторна робота №4

## Тестування HTTP API за допомогою Postman

**Виконала:** Закутська (Бєлоусова) Валерія Вячеславівна
**Група:** 6.1213-2
**Дата:** 18.12.2026

## Test Object

Postman Echo.
Base URL: https://postman-echo.com

## Collection

Lab 4 - API Testing.
Collection Variable: baseUrl = https://postman-echo.com

## Загальний результат

| Request | Tests | Passed | Failed |
|---|---:|---:|---:|
| GET with Params | 4 | 4 | 0 |
| POST JSON | 5 | 5 | 0 |
| Negative - 404 | 2 | 2 | 0 |
| Усього | 11 | 11 | 0 |

## Експеримент

Під час зміни очікуваного значення student на teacher
отримано 3 PASSED та 1 FAILED.
Після експерименту відновлено правильне очікуване значення.

## Висновок

Створено Postman Collection із трьома HTTP-запитами.
Виконано 11 автоматизованих перевірок.
Усі основні тести пройшли успішно.
Закріплено навички тестування HTTP API,
роботи зі змінними, JSON та assertions.
