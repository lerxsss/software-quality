import { describe, test, expect } from 'vitest';
import { calculateDiscount, validateQuantity, getShippingCost } from '../src/shop-utils.js';

describe('calculateDiscount', () => {
    test('10% discount', () => {
        const price = 100;
        const percent = 10;
        const result = calculateDiscount(price, percent);
        expect(result).toBe(90);
    });

    test('0% discount', () => {
        expect(calculateDiscount(100, 0)).toBe(100);
    });

    test('100% discount', () => {
        expect(calculateDiscount(100, 100)).toBe(0);
    });

    test('negative price', () => {
        expect(() => calculateDiscount(-10, 10)).toThrow();
    });
});

describe('validateQuantity', () => {
    test.for([
        [0, false],
        [1, true],
        [2, true],
        [9, true],
        [10, true],
        [11, false],
        [1.5, false]
    ])('quantity %j', ([quantity, expected]) => {
        expect(validateQuantity(quantity)).toBe(expected);
    });
});

describe('getShippingCost', () => {
    test('total 999', () => {
        expect(getShippingCost(999)).toBe(100);
    });

    test('total 1000', () => {
        expect(getShippingCost(1000)).toBe(0);
    });

    test('negative total', () => {
        expect(() => getShippingCost(-1)).toThrow();
    });
});

describe('Additional coverage tests', () => {
    test('rejects non-finite price', () => {
        expect(() => calculateDiscount(NaN, 10)).toThrow();
    });

    test('rejects non-finite discount', () => {
        expect(() => calculateDiscount(100, NaN)).toThrow();
    });

    test('rejects negative discount', () => {
        expect(() => calculateDiscount(100, -1)).toThrow();
    });

    test('rejects discount above 100%', () => {
        expect(() => calculateDiscount(100, 101)).toThrow();
    });

    test('rejects non-finite total', () => {
        expect(() => getShippingCost(Infinity)).toThrow();
    });
});
