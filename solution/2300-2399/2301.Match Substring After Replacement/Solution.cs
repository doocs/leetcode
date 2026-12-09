public class Solution {
    public bool MatchReplacement(string s, string sub, char[][] mappings) {
        Dictionary<char, HashSet<char>> d = new Dictionary<char, HashSet<char>>();
        foreach (char[] e in mappings) {
            if (!d.ContainsKey(e[0])) {
                d[e[0]] = new HashSet<char>();
            }
            d[e[0]].Add(e[1]);
        }
        for (int i = 0; i < s.Length - sub.Length + 1; i++) {
            bool ok = true;
            for (int j = 0; j < sub.Length && ok; j++) {
                char a = s[i + j], b = sub[j];
                if (a != b && (!d.ContainsKey(b) || !d[b].Contains(a))) {
                    ok = false;
                }
            }
            if (ok) {
                return true;
            }
        }
        return false;
    }
}
