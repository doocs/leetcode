function maxSubarrayLength(nums: number[], k: number): number {
    const cnt = new Map<number, number>();
    let l = 0;
    let overK = 0;
    const n = nums.length;

    for (let r = 0; r < n; ++r) {
        const x = nums[r];
        const c = (cnt.get(x) ?? 0) + 1;
        cnt.set(x, c);

        if (c === k + 1) overK++;

        if (overK > 0) {
            const y = nums[l++];
            const cy = cnt.get(y)!;
            if (cy === k + 1) overK--;
            cnt.set(y, cy - 1);
        }
    }

    return n - l;
}
