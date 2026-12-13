public class Solution {
    public string LexGreaterPermutation(string s, string target) {
        int[] cnt = new int[26];
        int n = target.Length;
        foreach (char ch in s) {
            ++cnt[ch - 'a'];
        }
        var ans = new StringBuilder();
        foreach (char ch in target) {
            if (cnt[ch - 'a'] == 0) {
                break;
            }
            --cnt[ch - 'a'];
            ans.Append(ch);
        }
        for (int i = ans.Length; i >= 0; --i) {
            if (i < n) {
                for (int c = target[i] - 'a' + 1; c < 26; ++c) {
                    if (cnt[c] == 0) {
                        continue;
                    }
                    --cnt[c];
                    var rest = new StringBuilder();
                    for (int x = 0; x < 26; ++x) {
                        while (cnt[x]-- > 0) {
                            rest.Append((char) ('a' + x));
                        }
                    }
                    return ans.ToString(0, i) + (char) ('a' + c) + rest.ToString();
                }
            }
            if (i > 0) {
                ++cnt[ans[i - 1] - 'a'];
            }
        }
        return "";
    }
}
