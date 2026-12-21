class Solution {
public:
    int calculateScore(string word, string chars, vector<int>& limits) {
        array<int, 26> cnt{};
        for (char c : word) {
            ++cnt[c - 'a'];
        }

        int total = 0;
        for (auto [i, c] : views::enumerate(chars)) {
            total += min(limits[i], cnt[c - 'a']);
        }
        return total;
    }
};