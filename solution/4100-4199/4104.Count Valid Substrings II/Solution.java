class Solution {
    public long countValidSubstrings(String s) {
        int a = -1, b = -1, c = -1;
        long res = 0;
        int n = s.length();

        for (int i = 0; i < n; i++) {
            char v = s.charAt(i);
            if (v == 'a') {
                a = i;
            } else if (v == 'b') {
                b = a;
            } else {
                c = b;
            }
            res += (i - c);
        }

        return res;
    }
}