class Solution {
    public int[] rearrangeArray(int[] nums, long k) {
        Arrays.sort(nums);
        int n = nums.length;
        long s = 0;
        for (int i = 0; i < n; i++) {
            s += nums[i];
            if (s < k) {
                continue;
            }
            if (s > k) {
                break;
            }
            if (i == n - 1 || nums[0] == nums[n - 1]) {
                return new int[0];
            }
            if (nums[i] == nums[n - 1]) {
                int t = nums[i];
                nums[i] = nums[0];
                nums[0] = t;
            }
            int t = nums[i];
            nums[i] = nums[n - 1];
            nums[n - 1] = t;
        }
        return nums;
    }
}