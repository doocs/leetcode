class Solution {
    public long countValidSubstrings(String s) {
        long count = 0;
        int lastInvalid = -1;
        int n = s.length();

        for (int j = 0; j < n; j++) {
            if (s.charAt(j) == 'c' && j >= 2 && s.charAt(j - 1) == 'b' && s.charAt(j - 2) == 'a') {
                lastInvalid = j - 2;
            }
            count += (j - lastInvalid);
        }

        return count;
    }
}