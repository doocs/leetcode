class Solution {
    int[] nums;

    public double extremumRatioSum(int[] nums) {
        this.nums = nums;
        return dfs(0, nums.length - 1);
    }

    double dfs(int l, int r) {
        if (l == r) {
            return 1.0;
        }
        int mid = (l + r) / 2;
        int L = mid - l + 1;
        int R = r - mid;
        int[] lmx = new int[L];
        int[] lmn = new int[L];
        int[] rmx = new int[R];
        int[] rmn = new int[R];
        int mx = nums[mid];
        int mn = nums[mid];
        for (int i = 0; i < L; i++) {
            int v = nums[mid - i];
            mx = Math.max(mx, v);
            mn = Math.min(mn, v);
            lmx[i] = mx;
            lmn[i] = mn;
        }
        mx = mn = nums[mid + 1];
        for (int j = 0; j < R; j++) {
            int v = nums[mid + 1 + j];
            mx = Math.max(mx, v);
            mn = Math.min(mn, v);
            rmx[j] = mx;
            rmn[j] = mn;
        }
        double[] inv = new double[R + 1];
        double[] psum = new double[R + 1];
        double[] pratio = new double[R + 1];
        for (int j = 0; j < R; j++) {
            inv[j + 1] = inv[j] + 1.0 / rmn[j];
            psum[j + 1] = psum[j] + rmx[j];
            pratio[j + 1] = pratio[j] + (double) rmx[j] / rmn[j];
        }
        double ans = 0.0;
        int p1 = -1;
        int p2 = -1;
        for (int i = 0; i < L; i++) {
            while (p1 + 1 < R && lmx[i] >= rmx[p1 + 1]) {
                p1++;
            }
            while (p2 + 1 < R && lmn[i] <= rmn[p2 + 1]) {
                p2++;
            }
            int a = Math.min(p1, p2);
            int b = Math.max(p1, p2);
            ans += (a + 1) * (double) lmx[i] / lmn[i];
            ans += pratio[R] - pratio[b + 1];
            if (p2 < p1) {
                ans += lmx[i] * (inv[p1 + 1] - inv[p2 + 1]);
            } else if (p1 < p2) {
                ans += (psum[p2 + 1] - psum[p1 + 1]) / lmn[i];
            }
        }
        return ans + dfs(l, mid) + dfs(mid + 1, r);
    }
}