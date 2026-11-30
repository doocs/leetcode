class Solution {
    public int findMirrorException(int[] nums) {
        Set<Integer> st = new HashSet<>();
        for (int x : nums) {
            st.add(x);
        }
        for (int x : nums) {
            int y = 0, t = x;
            while (t > 0) {
                y = y * 10 + t % 10;
                t /= 10;
            }
            if (!st.contains(y)) {
                return x;
            }
        }
        return -1;
    }
}