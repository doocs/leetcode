class Solution {
    static constexpr int MOD = 1'000'000'007;

public:
    int countValidStrings(int n, int k) {
        return (long long) pow(26, k) * pow(25, n - k) % MOD;
    }

    long long pow(long long x, int n) {
        long long res = 1;
        while (n) {
            if (n & 1) {
                res = res * x % MOD;
            }
            x = x * x % MOD;
            n >>= 1;
        }
        return res;
    }
};