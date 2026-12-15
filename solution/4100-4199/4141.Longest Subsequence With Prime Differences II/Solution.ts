const MX = 10_000_001;

const isPrime: boolean[] = (() => {
    const p = new Array<boolean>(MX).fill(true);
    p[0] = p[1] = false;
    for (let i = 2; i * i < MX; i++) {
        if (p[i]) {
            for (let j = i * i; j < MX; j += i) {
                p[j] = false;
            }
        }
    }
    return p;
})();

function longestGoodSubsequence(nums: number[]): number {
    const n = nums.length;
    const f: number[] = new Array<number>(n).fill(1);
    let ans = 1;
    for (const [i, x] of nums.entries()) {
        for (let j = 0; j < i; j++) {
            if (isPrime[Math.abs(x - nums[j])]) {
                f[i] = Math.max(f[i], f[j] + 1);
                ans = Math.max(ans, f[i]);
            }
        }
    }
    return ans;
}
