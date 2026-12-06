class Solution {
public:
    int minOperations(vector<int>& nums) {
        unordered_map<int, int> p;

        auto find = [&](this auto&& find, int x) -> int {
            if (!p.count(x)) {
                p[x] = x;
            }
            if (p[x] != x) {
                p[x] = find(p[x]);
            }
            return p[x];
        };

        int ans = 0, n = nums.size();
        for (int i = 0; i < n / 2; i++) {
            int x = nums[i], y = nums[n - i - 1];
            if (x != y) {
                int px = find(x), py = find(y);
                if (px != py) {
                    p[px] = py;
                    ans++;
                }
            }
        }
        return ans;
    }
};