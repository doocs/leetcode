class Solution {
    public long sumOfAncestors(int n, int[][] edges, int[] nums) {
        final int m = 100000;
        int[] spf = new int[m + 1];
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
            nums[i] = shrink(spf, nums[i]);
        }
        List<Integer>[] g = new ArrayList[n];
        Arrays.setAll(g, k -> new ArrayList<>());
        for (int[] e : edges) {
            g[e[0]].add(e[1]);
            g[e[1]].add(e[0]);
        }
        Map<Integer, Integer> freq = new HashMap<>();
        long ans = 0;
        Deque<int[]> stk = new ArrayDeque<>();
        stk.push(new int[] {0, -1, 0});
        while (!stk.isEmpty()) {
            int[] cur = stk.pop();
            int i = cur[0], fa = cur[1], state = cur[2];
            if (state == 0) {
                ans += freq.getOrDefault(nums[i], 0);
                freq.merge(nums[i], 1, Integer::sum);
                stk.push(new int[] {i, fa, 1});
                for (int j : g[i]) {
                    if (j != fa) {
                        stk.push(new int[] {j, i, 0});
                    }
                }
            } else {
                freq.merge(nums[i], -1, Integer::sum);
            }
        }
        return ans;
    }

    private int shrink(int[] spf, int x) {
        int res = 1;
        while (x > 1) {
            int p = spf[x];
            int cnt = 0;
            while (x % p == 0) {
                x /= p;
                ++cnt;
            }
            if (cnt % 2 == 1) {
                res *= p;
            }
        }
        return res;
    }
}
