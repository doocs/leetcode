function extremumRatioSum(nums: number[]): number {
    const dfs = (l: number, r: number): number => {
        if (l === r) {
            return 1.0;
        }
        const mid = Math.floor((l + r) / 2);
        const L = mid - l + 1;
        const R = r - mid;
        const lmx = new Array<number>(L);
        const lmn = new Array<number>(L);
        const rmx = new Array<number>(R);
        const rmn = new Array<number>(R);
        let mx = nums[mid];
        let mn = nums[mid];
        for (let i = 0; i < L; i++) {
            const v = nums[mid - i];
            mx = Math.max(mx, v);
            mn = Math.min(mn, v);
            lmx[i] = mx;
            lmn[i] = mn;
        }
        mx = mn = nums[mid + 1];
        for (let j = 0; j < R; j++) {
            const v = nums[mid + 1 + j];
            mx = Math.max(mx, v);
            mn = Math.min(mn, v);
            rmx[j] = mx;
            rmn[j] = mn;
        }
        const inv = new Array<number>(R + 1).fill(0);
        const psum = new Array<number>(R + 1).fill(0);
        const pratio = new Array<number>(R + 1).fill(0);
        for (let j = 0; j < R; j++) {
            inv[j + 1] = inv[j] + 1.0 / rmn[j];
            psum[j + 1] = psum[j] + rmx[j];
            pratio[j + 1] = pratio[j] + rmx[j] / rmn[j];
        }
        let ans = 0.0;
        let p1 = -1;
        let p2 = -1;
        for (let i = 0; i < L; i++) {
            while (p1 + 1 < R && lmx[i] >= rmx[p1 + 1]) {
                p1++;
            }
            while (p2 + 1 < R && lmn[i] <= rmn[p2 + 1]) {
                p2++;
            }
            const a = Math.min(p1, p2);
            const b = Math.max(p1, p2);
            ans += ((a + 1) * lmx[i]) / lmn[i];
            ans += pratio[R] - pratio[b + 1];
            if (p2 < p1) {
                ans += lmx[i] * (inv[p1 + 1] - inv[p2 + 1]);
            } else if (p1 < p2) {
                ans += (psum[p2 + 1] - psum[p1 + 1]) / lmn[i];
            }
        }
        return ans + dfs(l, mid) + dfs(mid + 1, r);
    };
    return dfs(0, nums.length - 1);
}
