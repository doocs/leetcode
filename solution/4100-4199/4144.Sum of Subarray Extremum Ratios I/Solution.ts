function extremumRatioSum(nums: number[]): number {
    let ans = 0;
    const n = nums.length;
    for (let i = 0; i < n; i++) {
        let [mx, mn] = [0, 100];
        for (let j = i; j < n; j++) {
            mx = Math.max(mx, nums[j]);
            mn = Math.min(mn, nums[j]);
            ans += mx / mn;
        }
    }
    return ans;
}
