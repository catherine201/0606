import { formatDate } from '../formatDate';

describe('formatDate', () => {
    const testDate = new Date(2025, 0, 15, 14, 30, 45);

    it('formats with default format YYYY-MM-DD HH:mm:ss', () => {
        const result = formatDate(testDate);
        expect(result).toBe('2025-01-15 14:30:45');
    });

    it('formats with custom format YYYY-MM-DD', () => {
        const result = formatDate(testDate, 'YYYY-MM-DD');
        expect(result).toBe('2025-01-15');
    });

    it('formats with custom format HH:mm:ss', () => {
        const result = formatDate(testDate, 'HH:mm:ss');
        expect(result).toBe('14:30:45');
    });

    it('accepts timestamp number', () => {
        const timestamp = testDate.getTime();
        const result = formatDate(timestamp, 'YYYY/MM/DD');
        expect(result).toBe('2025/01/15');
    });

    it('accepts date string', () => {
        const result = formatDate('2025-06-01T08:05:03', 'YYYY-MM-DD HH:mm:ss');
        expect(result).toBe('2025-06-01 08:05:03');
    });

    it('accepts Date object directly', () => {
        const result = formatDate(new Date(2025, 11, 31, 23, 59, 59));
        expect(result).toBe('2025-12-31 23:59:59');
    });

    it('pads single-digit months and days with leading zero', () => {
        const result = formatDate(new Date(2025, 2, 5, 3, 7, 1), 'YYYY-MM-DD HH:mm:ss');
        expect(result).toBe('2025-03-05 03:07:01');
    });

    it('throws on invalid date input', () => {
        expect(() => formatDate('invalid-date')).toThrow('Invalid date input');
    });
});
