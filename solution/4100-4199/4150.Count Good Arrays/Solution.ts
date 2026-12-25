function countGoodArrays(nums: number[]): number {
    const mod = 1000000007;
    const mx = Math.max(...nums);
    const n = nums.length;
    const f: number[][] = Array.from({ length: n }, () => new Array(mx + 2).fill(0));
    for (let j = 1; j <= nums[0]; j++) {
        f[0][j] = 1;
    }
    for (let i = 1; i < n; i++) {
        for (let j = 1; j <= nums[i]; j++) {
            f[i][j] = (f[i - 1][j - 1] + f[i - 1][j] + f[i - 1][j + 1]) % mod;
        }
    }
    let ans = 0;
    for (let j = 1; j <= nums[n - 1]; j++) {
        ans = (ans + f[n - 1][j]) % mod;
    }
    return ans;
}
