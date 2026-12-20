class Solution {
    public double extremumRatioSum(int[] nums) {
        double ans = 0;
        int n = nums.length;
        for (int i = 0; i < n; i++) {
            int mx = 0, mn = 100;
            for (int j = i; j < n; j++) {
                mx = Math.max(mx, nums[j]);
                mn = Math.min(mn, nums[j]);
                ans += (double) mx / mn;
            }
        }
        return ans;
    }
}