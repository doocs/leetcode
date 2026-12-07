function longestMirrorSubsequence(nums: number[]): number {
    const n = nums.length;
    const mn = Math.min(...nums);
    const mx = Math.max(...nums);
    const v = mx - mn;
    const m = Math.floor(n / 2) * v;
    const w = m * 2 + 1;
    const inf = 1e9;

    let prev = Array.from({ length: n }, () => Array(w).fill(-inf));

    for (let i = 0; i < n; i++) {
        prev[i][m] = 1;
    }

    let prev2: number[][] | null = null;

    for (let len = 2; len <= n; len++) {
        const sz = n - len + 1;
        const cur = Array.from({ length: sz }, () => Array(w).fill(-inf));

        const bound = Math.floor(len / 2) * v;
        const lo = m - bound;
        const hi = m + bound;

        for (let i = 0; i < sz; i++) {
            const j = i + len - 1;
            const delta = nums[i] - nums[j];
            cur[i][delta + m] = 2;

            for (let k = lo; k <= hi; k++) {
                cur[i][k] = Math.max(cur[i][k], prev[i][k], prev[i + 1][k]);

                const kk = k - delta;
                if (len >= 3 && kk >= 0 && kk < w) {
                    cur[i][k] = Math.max(cur[i][k], prev2![i + 1][kk] + 2);
                }
            }
        }

        prev2 = prev;
        prev = cur;
    }

    return prev[0][m];
}
