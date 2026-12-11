class Solution {
public:
    string lexGreaterPermutation(string s, string target) {
        int n = s.size();
        int cnt[26] = {0};

        for (char ch : s) {
            cnt[ch - 'a']++;
        }

        int p = 0;
        while (p < n && cnt[target[p] - 'a'] > 0) {
            cnt[target[p] - 'a']--;
            p++;
        }

        for (int i = p; i >= 0; --i) {
            if (i < n) {
                int t = target[i] - 'a';
                int pick = -1;
                for (int c = t + 1; c < 26; ++c) {
                    if (cnt[c] > 0) {
                        pick = c;
                        break;
                    }
                }

                if (pick != -1) {
                    string ans(n, ' ');
                    for (int j = 0; j < i; ++j) {
                        ans[j] = target[j];
                    }
                    ans[i] = 'a' + pick;
                    cnt[pick]--;

                    int idx = i + 1;
                    for (int c = 0; c < 26; ++c) {
                        while (cnt[c]-- > 0) {
                            ans[idx++] = 'a' + c;
                        }
                    }
                    return ans;
                }
            }

            if (i > 0) {
                cnt[target[i - 1] - 'a']++;
            }
        }

        return "";
    }
};