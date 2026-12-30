class Solution:
    def maxProfit(self, n: int, edges: List[List[int]], score: List[int]) -> int:
        if not edges:
            score.sort()
            return sum(s * i for i, s in enumerate(score, 1))

        req = [0] * n
        for u, v in edges:
            req[v] |= 1 << u

        for k in range(n):
            k_bit = 1 << k
            for i in range(n):
                if req[i] & k_bit:
                    req[i] |= req[k]

        groups = [0] * n
        for i in range(n):
            groups[req[i].bit_count()] |= 1 << i

        weight = [0] * n
        deps = [0] * n
        node_bit = [0] * n

        rank = 0
        for count in range(n):
            x = groups[count]
            while x:
                low_x = x & -x
                i = low_x.bit_length() - 1
                x ^= low_x
                node_bit[i] = 1 << rank
                weight[rank] = score[i]
                y = req[i]
                while y:
                    low_y = y & -y
                    deps[rank] |= node_bit[low_y.bit_length() - 1]
                    y ^= low_y
                rank += 1

        dp = [0] * (1 << n)
        required = [0] * 33
        all_mask = (1 << n) - 1

        visited = 0
        last = 0

        while visited != all_mask:
            i = (~visited & (visited + 1)).bit_length() - 1
            higher = last & (visited + 1)
            idx = (higher & -higher).bit_length() - 1 if higher else 32
            req_i = deps[i] | required[idx]
            required[i] = req_i
            last = higher | (1 << i)
            visited = last | req_i

            best = 0
            pos = visited.bit_count()
            x = last
            while x:
                low_x = x & -x
                j = low_x.bit_length() - 1
                x ^= low_x
                val = dp[visited ^ (1 << j)] + weight[j] * pos
                if val > best:
                    best = val
            dp[visited] = best

        return dp[all_mask]
