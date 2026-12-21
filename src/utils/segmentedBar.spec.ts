import { describe, it, expect } from 'vitest';
import { allocateSegmentedPercentages } from './segmentedBar';

describe('allocateSegmentedPercentages', () => {
    it('returns zero percentages when denominator or values are zero', () => {
        expect(allocateSegmentedPercentages([0, 0, 0], 0)).toEqual([
            { rounded: 0 },
            { rounded: 0 },
            { rounded: 0 },
        ]);
        expect(allocateSegmentedPercentages([0, 0, 0], 1000)).toEqual([
            { rounded: 0 },
            { rounded: 0 },
            { rounded: 0 },
        ]);
    });

    it('allocates rounded percentages summing to 100 and formats tiny non-zero segments', () => {
        const result = allocateSegmentedPercentages([25, 0, 99975], 100000);
        expect(result).toEqual([
            { rounded: 0, label: '<0,1%' },
            { rounded: 0, label: undefined },
            { rounded: 100, label: undefined },
        ]);
    });

    it('distributes largest remainder units fairly across non-zero segments', () => {
        const result = allocateSegmentedPercentages([1, 1, 1], 3);
        const sum = result.reduce((acc, item) => acc + item.rounded, 0);
        expect(sum).toBe(100);
        expect(result.map((item) => item.rounded)).toEqual([34, 33, 33]);
    });
});
