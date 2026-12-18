static const auto fast_io = []() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}();

class Solution {
    static const int MOD = 1e9 + 7;
    int C[405][12];

    void initComb() {
        for (int i = 0; i <= 400; ++i) {
            C[i][0] = 1;
            for (int j = 1; j <= min(i, 11); ++j) {
                C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD;
            }
        }
    }

    vector<int> toBaseB(const string& s, int b) {
        vector<int> num;
        num.reserve(s.size());
        for (char c : s) num.push_back(c - '0');

        vector<int> res;
        int start = 0, n = num.size();
        while (start < n) {
            int rem = 0;
            for (int i = start; i < n; ++i) {
                int cur = rem * 10 + num[i];
                num[i] = cur / b;
                rem = cur % b;
            }
            res.push_back(rem);
            while (start < n && num[start] == 0) start++;
        }
        reverse(res.begin(), res.end());
        return res;
    }

    int countValidUpTo(const vector<int>& X, int b) {
        int m = X.size();
        long long ans = 0;

        for (int L = 1; L < m; ++L) {
            for (int d = 1; d < b; ++d) {
                int rem = L - 1;
                int k = b - d;
                ans = (ans + C[rem + k - 1][k - 1]) % MOD;
            }
        }

        for (int i = 0; i < m; ++i) {
            int low = (i == 0) ? 1 : X[i - 1];
            int high = X[i] - 1;
            for (int d = low; d <= high; ++d) {
                int rem = m - 1 - i;
                int k = b - d;
                ans = (ans + C[rem + k - 1][k - 1]) % MOD;
            }
            if (i > 0 && X[i] < X[i - 1]) {
                break;
            }
            if (i == m - 1) {
                ans = (ans + 1) % MOD;
            }
        }

        return ans;
    }

    bool isValid(const vector<int>& X) {
        for (size_t i = 1; i < X.size(); ++i) {
            if (X[i] < X[i - 1]) return false;
        }
        return true;
    }

public:
    int countNumbers(string l, string r, int b) {
        initComb();

        vector<int> dl = toBaseB(l, b);
        vector<int> dr = toBaseB(r, b);

        int right = countValidUpTo(dr, b);
        int left = countValidUpTo(dl, b);
        int validL = isValid(dl) ? 1 : 0;

        return (right - left + validL + MOD) % MOD;
    }
};