function rearrangeArray(nums: number[], k: number): number[] {
    nums.sort((a, b) => a - b);
    const n = nums.length;
    let s = 0;
    for (let i = 0; i < n; i++) {
        s += nums[i];
        if (s < k) {
            continue;
        }
        if (s > k) {
            break;
        }
        if (i === n - 1 || nums[0] === nums[n - 1]) {
            return [];
        }
        if (nums[i] === nums[n - 1]) {
            [nums[i], nums[0]] = [nums[0], nums[i]];
        }
        [nums[i], nums[n - 1]] = [nums[n - 1], nums[i]];
    }
    return nums;
}
