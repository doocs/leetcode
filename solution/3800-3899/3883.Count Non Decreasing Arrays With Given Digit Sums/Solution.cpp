class Solution {
public:
    int countArrays(vector<int>& digitSum) {
        const int MOD = 1e9 + 7;

        for (int d : digitSum) {
            if (d > 31) return 0;
        }

        vector<int> numsWithSum[32];
        for (int i = 0; i <= 5000; ++i) {
            int s = 0, temp = i;
            while (temp > 0) {
                s += temp % 10;
                temp /= 10;
            }
            numsWithSum[s].push_back(i);
        }

        const auto& first = numsWithSum[digitSum[0]];
        if (first.empty()) return 0;

        vector<int> dp(first.size(), 1);

        for (size_t i = 1; i < digitSum.size(); ++i) {
            const auto& prevNums = numsWithSum[digitSum[i - 1]];
            const auto& currNums = numsWithSum[digitSum[i]];

            if (currNums.empty()) return 0;

            vector<int> nextDp(currNums.size(), 0);
            int runningSum = 0;
            size_t j = 0;

            for (size_t k = 0; k < currNums.size(); ++k) {
                while (j < prevNums.size() && prevNums[j] <= currNums[k]) {
                    runningSum += dp[j];
                    if (runningSum >= MOD) runningSum -= MOD;
                    j++;
                }
                nextDp[k] = runningSum;
            }

            if (j == 0) return 0;
            dp = move(nextDp);
        }

        int total = 0;
        for (int val : dp) {
            total += val;
            if (total >= MOD) total -= MOD;
        }

        return total;
    }
};