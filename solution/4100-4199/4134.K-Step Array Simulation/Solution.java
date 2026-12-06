class Solution {
    public int[] simulateArray(int[] nums, int k) {
        int[] updated = nums.clone();
        int n = nums.length;
        for (int t = 0; t < k; t++) {
            for (int i = 0; i < n; i++) {
                if (i > 0 && nums[i] > nums[i - 1]) {
                    updated[i]++;
                }
                if (i < n - 1 && nums[i] <= nums[i + 1]) {
                    updated[i]--;
                }
            }
            nums = updated.clone();
        }
        return nums;
    }
}