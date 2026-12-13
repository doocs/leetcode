class Solution {
    public String lexGreaterPermutation(String s, String target) {
        int[] cnt = new int[26];
        int n = target.length();
        for (int i = 0; i < s.length(); ++i) {
            ++cnt[s.charAt(i) - 'a'];
        }
        StringBuilder ans = new StringBuilder();
        for (int i = 0; i < n; ++i) {
            char c = target.charAt(i);
            if (cnt[c - 'a'] == 0) {
                break;
            }
            --cnt[c - 'a'];
            ans.append(c);
        }
        for (int i = ans.length(); i >= 0; --i) {
            if (i < n) {
                for (int c = target.charAt(i) - 'a' + 1; c < 26; ++c) {
                    if (cnt[c] == 0) {
                        continue;
                    }
                    --cnt[c];
                    StringBuilder rest = new StringBuilder();
                    for (int x = 0; x < 26; ++x) {
                        while (cnt[x]-- > 0) {
                            rest.append((char) ('a' + x));
                        }
                    }
                    return ans.substring(0, i) + (char) ('a' + c) + rest;
                }
            }
            if (i > 0) {
                ++cnt[ans.charAt(i - 1) - 'a'];
            }
        }
        return "";
    }
}
