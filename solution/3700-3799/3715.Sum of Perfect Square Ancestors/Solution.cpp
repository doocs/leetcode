class Solution {
public:
    long long sumOfAncestors(int n, vector<vector<int>>& edges, vector<int>& nums) {
        const int m = 100000;
        spf.resize(m + 1);
        for (int i = 1; i <= m; ++i) {
            spf[i] = i;
        }
        for (int i = 2; i * i <= m; ++i) {
            if (spf[i] != i) {
                continue;
            }
            for (int j = i * i; j <= m; j += i) {
                if (spf[j] == j) {
                    spf[j] = i;
                }
            }
        }
        for (int i = 0; i < n; ++i) {
            nums[i] = shrink(nums[i]);
        }
        g.assign(n, {});
        for (const auto& e : edges) {
            g[e[0]].push_back(e[1]);
            g[e[1]].push_back(e[0]);
        }
        freq.clear();
        ans = 0;
        vector<array<int, 3>> stk{{0, -1, 0}};
        while (!stk.empty()) {
            auto cur = stk.back();
            stk.pop_back();
            int i = cur[0], fa = cur[1], state = cur[2];
            if (state == 0) {
                ans += freq[nums[i]];
                ++freq[nums[i]];
                stk.push_back({i, fa, 1});
                for (int j : g[i]) {
                    if (j != fa) {
                        stk.push_back({j, i, 0});
                    }
                }
            } else {
                --freq[nums[i]];
            }
        }
        return ans;
    }

private:
    vector<int> spf;
    vector<vector<int>> g;
    unordered_map<int, int> freq;
    long long ans = 0;

    int shrink(int x) {
        int res = 1;
        while (x > 1) {
            int p = spf[x];
            int cnt = 0;
            while (x % p == 0) {
                x /= p;
                ++cnt;
            }
            if (cnt % 2) {
                res *= p;
            }
        }
        return res;
    }
};
