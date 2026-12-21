class Solution {
public:
    vector<int> countSuffix(vector<int>& nums, vector<int>& target) {
        int n = nums.size(), m = target.size();
        int len = m - n + 1;
        vector<int> ans(len, 0);

        // Step 1: Compute Z-array for nums
        vector<int> z(n, 0);
        z[0] = n;
        int l = 0, r = 0;
        for (int i = 1; i < n; ++i) {
            if (i <= r) {
                z[i] = min(r - i + 1, z[i - l]);
            }
            while (i + z[i] < n && nums[z[i]] == nums[i + z[i]]) {
                z[i]++;
            }
            if (i + z[i] - 1 > r) {
                l = i;
                r = i + z[i] - 1;
            }
        }

        // Step 2: Frequency delta table for multiset equivalence
        int freq[100001] = {0};
        int nonZero = 0;

        for (int x : nums) {
            if (freq[x] == 0) nonZero++;
            freq[x]++;
            if (freq[x] == 0) nonZero--;
        }

        for (int i = 0; i < n; ++i) {
            int x = target[i];
            if (freq[x] == 0) nonZero++;
            freq[x]--;
            if (freq[x] == 0) nonZero--;
        }

        // Step 3: Track latest bad index in target where target[j] < target[j+1]
        int last_bad = -1;
        if (n > 1) {
            for (int j = 0; j < n - 1; ++j) {
                if (target[j] < target[j + 1]) {
                    last_bad = j;
                }
            }
        }

        // Step 4: ExKMP matching and sliding window
        int left = 0, right = -1;
        for (int k = 0; k < len; ++k) {
            if (k > 0 && n > 1) {
                if (target[k + n - 2] < target[k + n - 1]) {
                    last_bad = k + n - 2;
                }
            }

            int lcp = 0;
            if (k <= right) {
                int k_prime = k - left;
                if (z[k_prime] < right - k + 1) {
                    lcp = z[k_prime];
                } else {
                    lcp = right - k + 1;
                    while (k + lcp < m && lcp < n && target[k + lcp] == nums[lcp]) {
                        lcp++;
                    }
                    left = k;
                    right = k + lcp - 1;
                }
            } else {
                while (k + lcp < m && lcp < n && target[k + lcp] == nums[lcp]) {
                    lcp++;
                }
                left = k;
                right = k + lcp - 1;
            }

            if (nonZero == 0) {
                int lower = (n > 1 && last_bad >= k) ? (last_bad - k + 1) : 0;
                int upper = min(lcp, n - 1);
                if (lower <= upper) {
                    ans[k] = upper - lower + 1;
                }
            }

            if (k + n < m) {
                int out = target[k];
                if (freq[out] == 0) nonZero++;
                freq[out]++;
                if (freq[out] == 0) nonZero--;

                int in = target[k + n];
                if (freq[in] == 0) nonZero++;
                freq[in]--;
                if (freq[in] == 0) nonZero--;
            }
        }

        return ans;
    }
};