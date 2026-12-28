public class Solution {
    public int[] CountSuffix(int[] nums, int[] target) {
        int n = nums.Length, m = target.Length;
        int len = m - n + 1;
        int[] ans = new int[len];

        int[] z = new int[n];
        z[0] = n;
        int l = 0, r = 0;
        for (int i = 1; i < n; ++i) {
            if (i <= r) {
                z[i] = Math.Min(r - i + 1, z[i - l]);
            }
            while (i + z[i] < n && nums[z[i]] == nums[i + z[i]]) {
                z[i]++;
            }
            if (i + z[i] - 1 > r) {
                l = i;
                r = i + z[i] - 1;
            }
        }

        int[] freq = new int[100001];
        int nonZero = 0;

        for (int i = 0; i < n; ++i) {
            int x = nums[i];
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

        int lastBad = -1;
        if (n > 1) {
            for (int j = 0; j < n - 1; ++j) {
                if (target[j] < target[j + 1]) {
                    lastBad = j;
                }
            }
        }

        int left = 0, right = -1;
        for (int k = 0; k < len; ++k) {
            if (k > 0 && n > 1) {
                if (target[k + n - 2] < target[k + n - 1]) {
                    lastBad = k + n - 2;
                }
            }

            int lcp = 0;
            if (k <= right) {
                int kPrime = k - left;
                if (z[kPrime] < right - k + 1) {
                    lcp = z[kPrime];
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
                int lower = (n > 1 && lastBad >= k) ? (lastBad - k + 1) : 0;
                int upper = Math.Min(lcp, n - 1);
                if (lower <= upper) {
                    ans[k] = upper - lower + 1;
                }
            }

            if (k + n < m) {
                int outElem = target[k];
                if (freq[outElem] == 0) nonZero++;
                freq[outElem]++;
                if (freq[outElem] == 0) nonZero--;

                int inElem = target[k + n];
                if (freq[inElem] == 0) nonZero++;
                freq[inElem]--;
                if (freq[inElem] == 0) nonZero--;
            }
        }

        return ans;
    }
}