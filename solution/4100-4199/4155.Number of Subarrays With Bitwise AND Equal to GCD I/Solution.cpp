class Solution {
public:
    long long countSubarrays(vector<int>& nums) {
        long long ans = 0;
        vector<array<long long, 3>> pre;
        for (int x : nums) {
            vector<array<long long, 3>> cur;
            cur.push_back({x, x, 1});
            for (auto& p : pre) {
                long long v = p[0] & x;
                long long g = gcd(p[1], (long long) x);
                long long cnt = p[2];
                auto& last = cur.back();
                if (last[0] == v && last[1] == g) {
                    last[2] += cnt;
                } else {
                    cur.push_back({v, g, cnt});
                }
            }
            for (auto& p : cur) {
                if (p[0] == p[1]) {
                    ans += p[2];
                }
            }
            pre = move(cur);
        }
        return ans;
    }
};