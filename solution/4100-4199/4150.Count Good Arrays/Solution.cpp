class Solution {
public:
    int countGoodArrays(vector<int>& nums) {
        const long long mod = 1000000007LL;
        int mx = ranges::max(nums);
        int n = nums.size();
        vector<vector<long long>> f(n, vector<long long>(mx + 2, 0));
        for (int j = 1; j <= nums[0]; j++) {
            f[0][j] = 1;
        }
        for (int i = 1; i < n; i++) {
            for (int j = 1; j <= nums[i]; j++) {
                f[i][j] = (f[i - 1][j - 1] + f[i - 1][j] + f[i - 1][j + 1]) % mod;
            }
        }
        long long ans = 0;
        for (int j = 1; j <= nums[n - 1]; j++) {
            ans = (ans + f[n - 1][j]) % mod;
        }
        return (int) ans;
    }
};