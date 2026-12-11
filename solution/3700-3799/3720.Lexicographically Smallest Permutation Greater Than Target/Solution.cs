public class Solution {
    public string LexGreaterPermutation(string s, string target) {
        int n = s.Length;
        int[] cnt = new int[26];

        for (int i = 0; i < n; i++) {
            cnt[s[i] - 'a']++;
        }

        int p = 0;
        while (p < n && cnt[target[p] - 'a'] > 0) {
            cnt[target[p] - 'a']--;
            p++;
        }

        for (int i = p; i >= 0; i--) {
            if (i < n) {
                int t = target[i] - 'a';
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
                        ans[j] = target[j];
                    }
                    ans[i] = (char)('a' + pick);
                    cnt[pick]--;

                    int idx = i + 1;
                    for (int c = 0; c < 26; c++) {
                        while (cnt[c]-- > 0) {
                            ans[idx++] = (char)('a' + c);
                        }
                    }
                    return new string(ans);
                }
            }

            if (i > 0) {
                cnt[target[i - 1] - 'a']++;
            }
        }

        return "";
    }
}