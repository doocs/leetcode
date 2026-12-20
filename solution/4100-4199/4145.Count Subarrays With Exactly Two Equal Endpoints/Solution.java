class Solution {
    public int countSubarrays(int[] nums) {
        Set<Integer> st = new HashSet<>();
        int ans = 0;
        for (int x : nums) {
            if (!st.add(x)) {
                ans++;
            }
        }
        return ans;
    }
}