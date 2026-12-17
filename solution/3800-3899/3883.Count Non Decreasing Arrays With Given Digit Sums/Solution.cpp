static const auto fast_io = []() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}();

class Solution {
public:
    int countArrays(vector<int>& digitSum) {
        const int MOD = 1e9 + 7;

        for (int d : digitSum) {
            if (d > 31) return 0;
        }

        vector<int> nums_with_sum[32];
        for (int i = 0; i <= 5000; ++i) {
            int s = 0, temp = i;
            while (temp > 0) {
                s += temp % 10;
                temp /= 10;
            }
            nums_with_sum[s].push_back(i);
        }

        const auto& first = nums_with_sum[digitSum[0]];
        if (first.empty()) return 0;

        vector<int> dp(first.size(), 1);

        for (size_t i = 1; i < digitSum.size(); ++i) {
            const auto& prev_nums = nums_with_sum[digitSum[i - 1]];
            const auto& curr_nums = nums_with_sum[digitSum[i]];

            if (curr_nums.empty()) return 0;

            vector<int> next_dp(curr_nums.size(), 0);
            int running_sum = 0;
            size_t j = 0;

            for (size_t k = 0; k < curr_nums.size(); ++k) {
                while (j < prev_nums.size() && prev_nums[j] <= curr_nums[k]) {
                    running_sum += dp[j];
                    if (running_sum >= MOD) running_sum -= MOD;
                    j++;
                }
                next_dp[k] = running_sum;
            }

            if (j == 0) return 0;
            dp = move(next_dp);
        }

        int total = 0;
        for (int val : dp) {
            total += val;
            if (total >= MOD) total -= MOD;
        }

        return total;
    }
};