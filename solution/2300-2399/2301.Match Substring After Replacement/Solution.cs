public class Solution {
    public bool MatchReplacement(string s, string sub, char[][] mappings) {
        int n = s.Length;
        int m = sub.Length;
        Dictionary<char, HashSet<char>> mapping =
            new Dictionary<char, HashSet<char>>();
        foreach (char[] p in mappings) {
            if (!mapping.ContainsKey(p[0])) {
                mapping[p[0]] = new HashSet<char>();
            }
            mapping[p[0]].Add(p[1]);
        }
        for (int i = 0; i < n - m + 1; i++) {
            for (int j = 0; j < m; j++) {
                if (s[i + j] != sub[j] &&
                    (!mapping.ContainsKey(sub[j]) ||
                     !mapping[sub[j]].Contains(s[i + j]))) {
                    break;
                }
                if (j == m - 1) {
                    return true;
                }
            }
        }
        return false;
    }
}