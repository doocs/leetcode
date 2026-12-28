class Solution {
    public long countSubarrays(int[] nums) {
        long ans = 0;
        List<long[]> pre = new ArrayList<>();
        for (int x : nums) {
            List<long[]> cur = new ArrayList<>();
            cur.add(new long[] {x, x, 1});
            for (long[] p : pre) {
                long v = p[0] & x;
                long g = gcd(p[1], x);
                long cnt = p[2];
                long[] last = cur.get(cur.size() - 1);
                if (last[0] == v && last[1] == g) {
                    last[2] += cnt;
                } else {
                    cur.add(new long[] {v, g, cnt});
                }
            }
            for (long[] p : cur) {
                if (p[0] == p[1]) {
                    ans += p[2];
                }
            }
            pre = cur;
        }
        return ans;
    }

    private long gcd(long a, long b) {
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }
}