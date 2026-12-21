class Solution:
    def minCost(self, n: int, colors: str, edges: List[List[int]]) -> int:
        if n == 1:
            return 0

        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)

        order = [0] * n
        parent = [-1] * n
        head_q = 0
        tail_q = 1

        while head_q < tail_q:
            u = order[head_q]
            head_q += 1
            p = parent[u]
            for v in adj[u]:
                if v != p:
                    parent[v] = u
                    order[tail_q] = v
                    tail_q += 1

        size = [1] * n
        sum0 = [0] * n
        sum1 = [0] * n
        INF = 10**16
        min_diff = [INF] * n

        for i in range(n - 1, -1, -1):
            u = order[i]
            sz = size[u]
            is_red = colors[u] == "R"
            make_red = 0 if is_red else sz
            make_blue = sz if is_red else 0

            dp0 = make_blue + sum0[u]
            dp1 = make_red + sum1[u]
            dp2 = dp0 + min_diff[u] if min_diff[u] < INF else INF

            if u == 0:
                return min(dp0, dp1, dp2)

            p = parent[u]
            size[p] += sz
            sum0[p] += dp0
            sum1[p] += dp0 if dp0 < dp1 else dp1
            diff = (dp1 if dp1 < dp2 else dp2) - dp0
            if diff < min_diff[p]:
                min_diff[p] = diff

        return 0
