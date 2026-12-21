export interface SegmentedPercentageAllocation {
    rounded: number;
    label?: string;
}

export function allocateSegmentedPercentages(
    values: number[],
    denominator: number,
): SegmentedPercentageAllocation[] {
    if (!Number.isFinite(denominator) || denominator <= 0) {
        return values.map(() => ({ rounded: 0 }));
    }

    const totalValue = values.reduce((acc, v) => acc + Math.max(0, Number.isFinite(v) ? v : 0), 0);
    if (totalValue <= 0) {
        return values.map(() => ({ rounded: 0 }));
    }

    const targetSum = Math.min(100, Math.round((totalValue / denominator) * 100));

    const rows = values.map((val, idx) => {
        const safeVal = Math.max(0, Number.isFinite(val) ? val : 0);
        const raw = (safeVal / denominator) * 100;
        const floored = Math.floor(raw);
        return {
            idx,
            val: safeVal,
            raw,
            allocated: floored,
            remainder: raw - floored,
        };
    });

    let remainingUnits = Math.max(0, targetSum - rows.reduce((acc, r) => acc + r.allocated, 0));
    const eligible = [...rows]
        .filter((r) => r.val > 0)
        .sort((a, b) => b.remainder - a.remainder);

    for (let i = 0; i < eligible.length && remainingUnits > 0; i++) {
        eligible[i]!.allocated += 1;
        remainingUnits -= 1;
    }

    return rows.map((r) => ({
        rounded: r.allocated,
        label:
            r.val > 0 && r.allocated === 0
                ? r.raw < 0.1
                    ? '<0,1%'
                    : `${r.raw.toFixed(1).replace('.', ',')}%`
                : undefined,
    }));
}
