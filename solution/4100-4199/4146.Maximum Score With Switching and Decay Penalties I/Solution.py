from math import inf


class Solution:
    def maxScore(
        self, events: list[list[int]], transitionCost: list[list[int]], decay: list[int]
    ) -> int:
        n = len(events)
        f = [[[-inf] * (n + 1) for _ in range(3)] for _ in range(n)]
        for cur in range(3):
            f[0][cur][1] = events[0][cur]
        for i in range(1, n):
            for cur in range(3):
                for prev in range(3):
                    if cur != prev:
                        best = max(f[i - 1][prev])
                        score = events[i][cur] - transitionCost[prev][cur]
                        f[i][cur][1] = max(f[i][cur][1], best + score)
                    else:
                        for k in range(1, i + 1):
                            score = events[i][cur] - decay[cur] * k
                            f[i][cur][k + 1] = max(
                                f[i][cur][k + 1], f[i - 1][cur][k] + score
                            )
        return int(max(max(f[n - 1][cur][1:]) for cur in range(3)))
