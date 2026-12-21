class Solution {
    public int calculateScore(String word, String chars, int[] limits) {
        int[] cnt = new int[26];
        for (char c : word.toCharArray()) {
            cnt[c - 'a']++;
        }

        int total = 0;
        for (int i = 0; i < chars.length(); i++) {
            total += Math.min(limits[i], cnt[chars.charAt(i) - 'a']);
        }
        return total;
    }
}