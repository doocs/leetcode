class Solution {
public:
    long long findPermutationDifference(string s, string t) {
        queue<int> pos[26];
        for (int i = 0; i < t.size(); i++) {
            pos[t[i] - 'a'].push(i);
        }
        long long ans = 0;
        for (int i = 0; i < s.size(); i++) {
            auto& q = pos[s[i] - 'a'];
            ans += abs(i - q.front());
            q.pop();
        }
        return ans;
    }
};