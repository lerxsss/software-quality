# Лабораторна робота №3

## Модульне тестування програмного коду за допомогою Vitest

**Виконала:** Закутська (Бєлоусова) Валерія Вячеславівна
**Група:** 6.1213-2
**Дата:** 18.12.2026

## Мета роботи

Ознайомитися з модульним тестуванням, схемою AAA,
параметризованими тестами та аналізом Code Coverage.

## Environment

- OS: Windows 10
- Node.js: 22.16.0
- npm: 10.9.2
- Vitest: 5.0.3

## Test Object

Файл src/shop-utils.js:

- calculateDiscount()
- validateQuantity()
- getShippingCost()

## Test Cases

| Function | Test Data | Expected Result | Status |
|---|---|---|---|
| calculateDiscount | 100, 10 | 90 | Pass |
| calculateDiscount | 100, 0 | 100 | Pass |
| calculateDiscount | 100, 100 | 0 | Pass |
| calculateDiscount | -10, 10 | Error | Pass |
| validateQuantity | 0 | false | Pass |
| validateQuantity | 1 | true | Pass |
| validateQuantity | 2 | true | Pass |
| validateQuantity | 9 | true | Pass |
| validateQuantity | 10 | true | Pass |
| validateQuantity | 11 | false | Pass |
| validateQuantity | 1.5 | false | Pass |
| getShippingCost | 999 | 100 | Pass |
| getShippingCost | 1000 | 0 | Pass |
| getShippingCost | -1 | Error | Pass |

## Test Design Techniques

Для validateQuantity використано Boundary Value Analysis,
Equivalence Partitioning та параметризовані тести test.for().

Для calculateDiscount перевірено нижню та верхню межі
знижки, коректні й некоректні значення.

Для getShippingCost перевірено межу 1000 та від'ємне значення.

## Початковий Code Coverage

| Metric | Coverage |
|---|---:|
| Statements | 90.9% |
| Branches | 94.44% |
| Functions | 100% |
| Lines | 90.9% |

Початковий результат: 14 passed, 0 failed.
Непокритим залишився рядок 13.

## Додаткове завдання

Додано п'ять тестів для збільшення покриття:

| Test Data | Expected Result | Status |
|---|---|---|
| calculateDiscount(NaN, 10) | Error | Pass |
| calculateDiscount(100, NaN) | Error | Pass |
| calculateDiscount(100, -1) | Error | Pass |
| calculateDiscount(100, 101) | Error | Pass |
| getShippingCost(Infinity) | Error | Pass |

## Фінальний Code Coverage

| Metric | Coverage |
|---|---:|
| Statements | 100% |
| Branches | 100% |
| Functions | 100% |
| Lines | 100% |

## Результати

- Total tests: 19
- Passed: 19
- Failed: 0

Отримано HTML Coverage Report.

## Висновок

Під час лабораторної роботи створено 19 модульних
тестів за допомогою Vitest. Застосовано схему AAA,
аналіз граничних значень і параметризовані тести.

Усі тести виконано успішно. Після додавання п'яти
додаткових тестів досягнуто 100% покриття коду.

Водночас 100% Code Coverage не гарантує повної
відсутності дефектів у програмному забезпеченні.
