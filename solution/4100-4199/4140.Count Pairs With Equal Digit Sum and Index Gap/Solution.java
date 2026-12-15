class Solution {
    public long countPairs(int[] nums, int d) {
        long ans = 0;
        Map<Integer, List<Integer>> g = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int x = nums[i];
            int y = 0;
            while (x > 0) {
                y += x % 10;
                x /= 10;
            }
            List<Integer> list = g.computeIfAbsent(y, k -> new ArrayList<>());
            list.add(i);
            int j = Collections.binarySearch(list, i - d + 1);
            if (j < 0) {
                j = -j - 1;
            }
            ans += j;
        }
        return ans;
    }
}