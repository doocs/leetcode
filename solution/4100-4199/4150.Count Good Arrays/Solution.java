class Solution {
    public int countGoodArrays(int[] nums) {
        int mod = 1_000_000_007;
        int mx = 0;
        for (int x : nums) mx = Math.max(mx, x);
        int n = nums.length;
        long[][] f = new long[n][mx + 2];
        for (int j = 1; j <= nums[0]; j++) {
            f[0][j] = 1;
        }
        for (int i = 1; i < n; i++) {
            for (int j = 1; j <= nums[i]; j++) {
                f[i][j] = (f[i - 1][j - 1] + f[i - 1][j] + f[i - 1][j + 1]) % mod;
            }
        }
        long ans = 0;
        for (int j = 1; j <= nums[n - 1]; j++) {
            ans = (ans + f[n - 1][j]) % mod;
        }
        return (int) ans;
    }
}