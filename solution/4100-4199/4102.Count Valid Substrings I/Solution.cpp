static const auto fast_io = []() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}();

class Solution {
public:
    long long countValidSubstrings(const string& s) {
        long long count = 0;
        int last_invalid = -1;
        int n = s.size();

        for (int j = 0; j < n; ++j) {
            if (s[j] == 'c' && j >= 2 && s[j - 1] == 'b' && s[j - 2] == 'a') {
                last_invalid = j - 2;
            }
            count += (j - last_invalid);
        }

        return count;
    }
};