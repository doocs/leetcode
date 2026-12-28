class Solution {
public:
    bool repeatedStringMatch(string a, string b, int x, int y) {
        long long n = a.size(), m = b.size();
        string s, t;
        for (int i = 0; i < min<long long>(y, n / m + 2); ++i)
            s += b;
        long long end = min(n - 1, n * x - m * y) + s.size();
        if (end < (long long) s.size()) return false;
        while ((long long) t.size() < end) t += a;
        t.resize(end);
        return t.find(s) != string::npos;
    }
};