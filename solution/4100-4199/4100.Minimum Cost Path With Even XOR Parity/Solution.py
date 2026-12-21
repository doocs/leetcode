class Solution:
    def minActivationCost(self, edges: list[list[int]], values: list[int]) -> int:
        parity = [v.bit_count() & 1 for v in values]

        INF = 2_000_000_001
        best = [INF] * len(values)
        ans = INF

        for u, v, cost in edges:
            if cost >= ans:
                continue

            pu = parity[u]
            pv = parity[v]

            if pu == pv:
                ans = cost
            else:
                center = u if pu == 0 else v
                b = best[center]
                if b != INF:
                    total = b + cost
                    if total < ans:
                        ans = total
                if cost < b:
                    best[center] = cost

        return -1 if ans == INF else ans

    minCost = minActivationCost
