class Solution {
    public long findPermutationDifference(String s, String t) {
        var pos = new ArrayDeque[26];
        Arrays.setAll(pos, k -> new ArrayDeque<>());
        for (int i = 0; i < t.length(); i++) {
            pos[t.charAt(i) - 'a'].offer(i);
        }
        long ans = 0;
        for (int i = 0; i < s.length(); i++) {
            int j = (int) pos[s.charAt(i) - 'a'].poll();
            ans += Math.abs(i - j);
        }
        return ans;
    }
}