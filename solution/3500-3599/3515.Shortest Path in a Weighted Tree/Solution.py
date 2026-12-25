class Solution:
    def treeQueries(
        self, n: int, edges: list[list[int]], queries: list[list[int]]
    ) -> list[int]:
        head = [-1] * (n + 1)
        to = [0] * (2 * n)
        weight = [0] * (2 * n)
        nxt = [0] * (2 * n)
        edge_cnt = 0

        for u, v, w in edges:
            to[edge_cnt] = v
            weight[edge_cnt] = w
            nxt[edge_cnt] = head[u]
            head[u] = edge_cnt
            edge_cnt += 1

            to[edge_cnt] = u
            weight[edge_cnt] = w
            nxt[edge_cnt] = head[v]
            head[v] = edge_cnt
            edge_cnt += 1

        tin = [0] * (n + 1)
        tout = [0] * (n + 1)
        depth = [0] * (n + 1)
        edge_weight = [0] * (n + 1)
        parent = [0] * (n + 1)
        initial_dist = [0] * (n + 1)

        curr_edge = list(head)
        stack = [1]
        timer = 1
        tin[1] = 1

        while stack:
            u = stack[-1]
            e = curr_edge[u]
            if e != -1:
                curr_edge[u] = nxt[e]
                v = to[e]
                w = weight[e]
                if v != parent[u]:
                    parent[v] = u
                    depth[v] = depth[u] + 1
                    edge_weight[v] = w
                    initial_dist[v] = initial_dist[u] + w
                    timer += 1
                    tin[v] = timer
                    stack.append(v)
            else:
                tout[u] = timer
                stack.pop()

        bit = [0] * (n + 2)

        def bit_add(idx: int, val: int):
            while idx <= n + 1:
                bit[idx] += val
                idx += idx & -idx

        def bit_query(idx: int) -> int:
            s = 0
            while idx > 0:
                s += bit[idx]
                idx -= idx & -idx
            return s

        ans = []
        for q in queries:
            if q[0] == 1:
                u, v, w_new = q[1], q[2], q[3]
                c = u if depth[u] > depth[v] else v
                delta = w_new - edge_weight[c]
                edge_weight[c] = w_new
                bit_add(tin[c], delta)
                bit_add(tout[c] + 1, -delta)
            else:
                x = q[1]
                ans.append(initial_dist[x] + bit_query(tin[x]))

        return ans
