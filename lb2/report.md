# Лабораторна робота №2

## Проєктування тестів. Checklist, Test Cases та Decision Table

**Виконала:** Закутська (Бєлоусова) Валерія Вячеславівна  
**Група:** 6.1213-2  
**Дата виконання:** 17.12.2026

## Тестовий об'єкт

SauceDemo — https://www.saucedemo.com/

## Test Conditions

- TCND-01 — успішна авторизація валідного користувача.
- TCND-02 — авторизація з неправильним Username.
- TCND-03 — авторизація з неправильним Password.
- TCND-04 — авторизація з порожнім Username.
- TCND-05 — авторизація з порожнім Password.
- TCND-06 — авторизація заблокованого користувача.

## Checklist

- Перевірити вхід з валідними даними.
- Перевірити вхід з неправильним Username.
- Перевірити вхід з неправильним Password.
- Перевірити вхід з порожнім Username.
- Перевірити вхід з порожнім Password.
- Перевірити вхід заблокованого користувача.

## Test Cases

### TC-LOGIN-01

**Title:** Успішна авторизація standard_user  
**Type:** Positive

**Preconditions:**
- Відкрита сторінка Login SauceDemo.
- Користувач не авторизований.

**Test Data:**
- Username: standard_user
- Password: secret_sauce

**Steps:**
1. Ввести standard_user.
2. Ввести secret_sauce.
3. Натиснути Login.

**Expected Result:** Користувач успішно авторизується та переходить на сторінку Products.

**Actual Result:** Після натискання Login відкрилася сторінка Products.

**Result:** Pass

### TC-LOGIN-02

**Title:** Авторизація з неправильним паролем  
**Type:** Negative

**Preconditions:**
- Відкрита сторінка Login SauceDemo.
- Користувач не авторизований.

**Test Data:**
- Username: standard_user
- Password: wrong_password

**Steps:**
1. Ввести standard_user.
2. Ввести wrong_password.
3. Натиснути Login.

**Expected Result:** Авторизація відхиляється. Відображається повідомлення Epic sadface: Username and password do not match any user in this service.

**Actual Result:** Авторизація не відбулася. На сторінці Login відобразилося повідомлення Epic sadface: Username and password do not match any user in this service.

**Result:** Pass

### TC-LOGIN-03

**Title:** Авторизація заблокованого користувача  
**Type:** Negative

**Preconditions:**
- Відкрита сторінка Login SauceDemo.
- Користувач не авторизований.

**Test Data:**
- Username: locked_out_user
- Password: secret_sauce

**Steps:**
1. Ввести locked_out_user.
2. Ввести secret_sauce.
3. Натиснути Login.

**Expected Result:** Авторизація відхиляється. Відображається повідомлення Epic sadface: Sorry, this user has been locked out.

**Actual Result:** Авторизація не відбулася. На сторінці Login відобразилося повідомлення Epic sadface: Sorry, this user has been locked out.

**Result:** Pass

## Decision Table

T — True, F — False, "-" — умова не впливає на результат.

| Condition / Action | R1 | R2 | R3 | R4 | R5 |
|---|---|---|---|---|---|
| Username valid | T | T | F | T | F |
| Password valid | T | T | T | F | F |
| User locked | F | T | - | - | - |
| A1: Products | X | | | | |
| A2: Locked message | | X | | | |
| A3: Invalid credentials | | | X | X | X |

## Покриття Decision Table

- TC-LOGIN-01 — R1.
- TC-LOGIN-02 — R4.
- TC-LOGIN-03 — R2.

Правила R3 та R5 залишилися без окремих Test Cases.

## Результати тестування

| Test Case | Type | Result |
|---|---|---|
| TC-LOGIN-01 | Positive | Pass |
| TC-LOGIN-02 | Negative | Pass |
| TC-LOGIN-03 | Negative | Pass |

## Висновок

Під час виконання лабораторної роботи було визначено шість Test Conditions, сформовано Checklist, розроблено три Test Cases та побудовано Decision Table. Усі три тестові сценарії виконано успішно. Фактичні результати відповідають очікуваним. Закріплено навички проєктування та виконання тестів.
