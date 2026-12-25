class Solution:
    def minimumCost(self, nums: list[int], cost: list[int], k: int) -> int:
        n = len(nums)
        prefN = [0] * (n + 1)
        prefC = [0] * (n + 1)
        for i in range(n):
            prefN[i + 1] = prefN[i] + nums[i]
            prefC[i + 1] = prefC[i] + cost[i]

        dp = [0] * (n + 1)
        q = [0] * (n + 1)
        head = 0
        tail = 0

        def eval_line(i: int, x: int) -> int:
            return dp[i] - prefC[i] * x

        def is_redundant(l1: int, l2: int, l3: int) -> bool:
            return (dp[l3] - dp[l2]) * (prefC[l2] - prefC[l1]) <= (dp[l2] - dp[l1]) * (
                prefC[l3] - prefC[l2]
            )

        q[tail] = 0
        tail += 1

        for j in range(1, n + 1):
            x = prefN[j] + k

            while head + 1 < tail and eval_line(q[head], x) >= eval_line(
                q[head + 1], x
            ):
                head += 1

            best = q[head]
            dp[j] = prefN[j] * prefC[j] + k * prefC[n] + eval_line(best, x)

            while tail - head >= 2 and is_redundant(q[tail - 2], q[tail - 1], j):
                tail -= 1
            q[tail] = j
            tail += 1

        return dp[n]
