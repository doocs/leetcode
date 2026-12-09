function gcdValues(nums: number[], queries: number[]): number[] {
    const mx = Math.max(...nums);
    const cnt: number[] = Array(mx + 1).fill(0);
    const cntG: number[] = Array(mx + 1).fill(0);
    for (const x of nums) {
        cnt[x]++;
    }
    for (let i = mx; i > 0; --i) {
        let v = 0;
        for (let j = i; j <= mx; j += i) {
            v += cnt[j];
            cntG[i] -= cntG[j];
        }
        cntG[i] += (v * (v - 1)) / 2;
    }
    for (let i = 2; i <= mx; ++i) {
        cntG[i] += cntG[i - 1];
    }
    const ans: number[] = [];
    for (const q of queries) {
        const target = q + 1;
        let l = 0;
        let r = cntG.length;
        while (l < r) {
            const mid = (l + r) >> 1;
            if (cntG[mid] >= target) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        ans.push(l);
    }
    return ans;
}
