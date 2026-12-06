class Solution {
    Map<Integer, Integer> p = new HashMap<>();

    int find(int x) {
        p.putIfAbsent(x, x);
        if (p.get(x) != x) {
            p.put(x, find(p.get(x)));
        }
        return p.get(x);
    }

    public int minOperations(int[] nums) {
        int ans = 0, n = nums.length;
        for (int i = 0; i < n / 2; i++) {
            int x = nums[i], y = nums[n - i - 1];
            if (x != y) {
                int px = find(x), py = find(y);
                if (px != py) {
                    p.put(px, py);
                    ans++;
                }
            }
        }
        return ans;
    }
}