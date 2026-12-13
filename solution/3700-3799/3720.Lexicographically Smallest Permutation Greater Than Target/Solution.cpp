class Solution {
public:
    string lexGreaterPermutation(string s, string target) {
        int cnt[26]{};
        int n = target.size();
        for (char c : s) {
            ++cnt[c - 'a'];
        }
        string ans;
        for (char c : target) {
            if (cnt[c - 'a'] == 0) {
                break;
            }
            --cnt[c - 'a'];
            ans.push_back(c);
        }
        for (int i = (int) ans.size(); i >= 0; --i) {
            if (i < n) {
                for (int c = target[i] - 'a' + 1; c < 26; ++c) {
                    if (cnt[c] == 0) {
                        continue;
                    }
                    --cnt[c];
                    string rest;
                    for (int x = 0; x < 26; ++x) {
                        rest.append(cnt[x], char('a' + x));
                    }
                    return ans.substr(0, i) + char('a' + c) + rest;
                }
            }
            if (i > 0) {
                ++cnt[ans[i - 1] - 'a'];
            }
        }
        return "";
    }
};
