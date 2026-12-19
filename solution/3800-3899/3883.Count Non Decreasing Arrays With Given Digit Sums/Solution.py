class Solution:
    def countArrays(self, digitSum: list[int]) -> int:
        MOD = 1_000_000_007

        if any(d > 31 for d in digitSum):
            return 0

        nums_with_sum = [[] for _ in range(32)]
        for i in range(5001):
            s = 0
            temp = i
            while temp:
                s += temp % 10
                temp //= 10
            nums_with_sum[s].append(i)

        first = nums_with_sum[digitSum[0]]
        if not first:
            return 0

        dp = [1] * len(first)

        for i in range(1, len(digitSum)):
            prev_nums = nums_with_sum[digitSum[i - 1]]
            curr_nums = nums_with_sum[digitSum[i]]

            if not curr_nums:
                return 0

            next_dp = [0] * len(curr_nums)
            running_sum = 0
            j = 0
            prev_len = len(prev_nums)

            for k in range(len(curr_nums)):
                curr_val = curr_nums[k]
                while j < prev_len and prev_nums[j] <= curr_val:
                    running_sum += dp[j]
                    if running_sum >= MOD:
                        running_sum -= MOD
                    j += 1
                next_dp[k] = running_sum

            if j == 0:
                return 0

            dp = next_dp

        return sum(dp) % MOD
