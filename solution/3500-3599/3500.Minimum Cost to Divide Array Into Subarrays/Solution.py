class Solution:
    def minimumCost(self, nums: list[int], cost: list[int], k: int) -> int:
        n = len(nums)
        pref_nums = [0] * (n + 1)
        pref_cost = [0] * (n + 1)
        for i in range(n):
            pref_nums[i + 1] = pref_nums[i] + nums[i]
            pref_cost[i + 1] = pref_cost[i] + cost[i]

        dp = [0] * (n + 1)
        q = [0] * (n + 1)
        head = 0
        tail = 0

        def eval_line(i: int, x: int) -> int:
            return dp[i] - pref_cost[i] * x

        def is_redundant(l1: int, l2: int, l3: int) -> bool:
            return (dp[l3] - dp[l2]) * (pref_cost[l2] - pref_cost[l1]) <= (
                dp[l2] - dp[l1]
            ) * (pref_cost[l3] - pref_cost[l2])

        q[tail] = 0
        tail += 1

        for j in range(1, n + 1):
            x = pref_nums[j] + k

            while head + 1 < tail and eval_line(q[head], x) >= eval_line(
                q[head + 1], x
            ):
                head += 1

            best = q[head]
            dp[j] = pref_nums[j] * pref_cost[j] + k * pref_cost[n] + eval_line(best, x)

            while tail - head >= 2 and is_redundant(q[tail - 2], q[tail - 1], j):
                tail -= 1
            q[tail] = j
            tail += 1

        return dp[n]
