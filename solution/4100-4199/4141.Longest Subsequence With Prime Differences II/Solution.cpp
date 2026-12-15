#include <algorithm>
#include <cmath>
using namespace std;

constexpr int MX = 10'000'001;
bool is_prime[MX];

auto init = [] {
    for (int i = 0; i < MX; i++) is_prime[i] = true;
    is_prime[0] = is_prime[1] = false;
    for (int i = 2; (long long) i * i < MX; i++) {
        if (is_prime[i]) {
            for (int j = i * i; j < MX; j += i) {
                is_prime[j] = false;
            }
        }
    }
    return 0;
}();

class Solution {
public:
    int longestGoodSubsequence(vector<int>& nums) {
        int n = nums.size();
        int f[100005];
        for (int i = 0; i < n; i++) f[i] = 1;
        int ans = 1;
        for (int i = 0; i < n; i++) {
            int x = nums[i];
            for (int j = 0; j < i; j++) {
                if (is_prime[abs(x - nums[j])]) {
                    f[i] = max(f[i], f[j] + 1);
                    ans = max(ans, f[i]);
                }
            }
        }
        return ans;
    }
};