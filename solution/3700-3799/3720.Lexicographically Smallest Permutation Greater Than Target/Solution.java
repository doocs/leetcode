class Solution {
    public String lexGreaterPermutation(String s, String target) {
        int n = s.length();
        int[] cnt = new int[26];

        for (int i = 0; i < n; i++) {
            cnt[s.charAt(i) - 'a']++;
        }

        int p = 0;
        while (p < n && cnt[target.charAt(p) - 'a'] > 0) {
            cnt[target.charAt(p) - 'a']--;
            p++;
        }

        for (int i = p; i >= 0; i--) {
            if (i < n) {
                int t = target.charAt(i) - 'a';
                int pick = -1;
                for (int c = t + 1; c < 26; c++) {
                    if (cnt[c] > 0) {
                        pick = c;
                        break;
                    }
                }

                if (pick != -1) {
                    char[] ans = new char[n];
                    for (int j = 0; j < i; j++) {
                        ans[j] = target.charAt(j);
                    }
                    ans[i] = (char) ('a' + pick);
                    cnt[pick]--;

                    int idx = i + 1;
                    for (int c = 0; c < 26; c++) {
                        while (cnt[c]-- > 0) {
                            ans[idx++] = (char) ('a' + c);
                        }
                    }
                    return new String(ans);
                }
            }

            if (i > 0) {
                cnt[target.charAt(i - 1) - 'a']++;
            }
        }

        return "";
    }
}