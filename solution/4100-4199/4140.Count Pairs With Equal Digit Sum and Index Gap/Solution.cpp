class Solution {
public:
    long long countPairs(vector<int>& nums, int d) {
        long long ans = 0;
        unordered_map<int, vector<int>> g;
        for (int i = 0; i < (int) nums.size(); i++) {
            int x = nums[i];
            int y = 0;
            while (x > 0) {
                y += x % 10;
                x /= 10;
            }
            auto& list = g[y];
            list.push_back(i);
            int j = lower_bound(list.begin(), list.end(), i - d + 1) - list.begin();
            ans += j;
        }
        return ans;
    }
};