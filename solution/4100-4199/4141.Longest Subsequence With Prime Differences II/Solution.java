class Solution {
    private static final int MX = 10_000_001;
    private static final boolean[] IS_PRIME = new boolean[MX];

    static {
        Arrays.fill(IS_PRIME, true);
        IS_PRIME[0] = IS_PRIME[1] = false;
        for (int i = 2; (long) i * i < MX; i++) {
            if (IS_PRIME[i]) {
                for (int j = i * i; j < MX; j += i) {
                    IS_PRIME[j] = false;
                }
            }
        }
    }

    public int longestGoodSubsequence(int[] nums) {
        int n = nums.length;
        int[] f = new int[n];
        Arrays.fill(f, 1);
        int ans = 1;
        for (int i = 0; i < n; i++) {
            int x = nums[i];
            for (int j = 0; j < i; j++) {
                if (IS_PRIME[Math.abs(x - nums[j])]) {
                    f[i] = Math.max(f[i], f[j] + 1);
                    ans = Math.max(ans, f[i]);
                }
            }
        }
        return ans;
    }
}