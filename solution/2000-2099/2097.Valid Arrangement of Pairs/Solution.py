class Solution:
    def validArrangement(self, pairs: list[list[int]]) -> list[list[int]]:
        g = defaultdict(list)
        indeg = defaultdict(int)
        for u, v in pairs:
            g[u].append(v)
            indeg[v] += 1

        start = pairs[0][0]
        for u, vs in g.items():
            if len(vs) == indeg[u] + 1:
                start = u
                break

        ans = []

        def dfs(u: int):
            while len(g[u]):
                v = g[u].pop()
                dfs(v)
                ans.append((u, v))

        dfs(start)
        ans.reverse()
        return ans
