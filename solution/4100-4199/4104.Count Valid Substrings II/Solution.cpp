static const auto fast_io = []() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}();

class Solution {
public:
    long long countValidSubstrings(const string& s) {
        int a = -1, b = -1, c = -1;
        long long res = 0;
        int n = s.size();

        for (int i = 0; i < n; ++i) {
            char v = s[i];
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
};