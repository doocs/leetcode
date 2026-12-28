function countSubarrays(nums: number[]): number {
    let ans = 0;
    let pre: [number, number, number][] = [];
    const gcd = (a: number, b: number): number => {
        while (b) {
            [a, b] = [b, a % b];
        }
        return a;
    };
    for (const x of nums) {
        const cur: [number, number, number][] = [[x, x, 1]];
        for (const [v, g, cnt] of pre) {
            const a = v & x;
            const b = gcd(g, x);
            const last = cur[cur.length - 1];
            if (last[0] === a && last[1] === b) {
                last[2] += cnt;
            } else {
                cur.push([a, b, cnt]);
            }
        }
        for (const [v, g, cnt] of cur) {
            if (v === g) {
                ans += cnt;
            }
        }
        pre = cur;
    }
    return ans;
}
