import { it, expect, describe } from 'vitest'; // describe - create a test suite, it - create a test case, expect - make an assertion
import { formatMoney } from './money';

describe('formatMoney', () => {
    it('format 1999 cents as $19.99', () => {
        expect(formatMoney(1999)).toBe('$19.99');
    });

    it('display 2 decimals', () => {
        expect(formatMoney(1090)).toBe('$10.90');
        expect(formatMoney(100)).toBe('$1.00');
    });
});