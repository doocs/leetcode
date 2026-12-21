class Solution {
public:
    long long extremumRatioSum(vector<int>& nums) {
        long long ans = 1, cnt = 1;
        for (auto [a, b] : nums | views::pairwise) {
            cnt = (a == b) ? cnt + 1 : 1;
            ans += cnt;
        }
        return ans;
    }
};