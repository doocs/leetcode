class Solution:
    def numberOfEdgesAdded(self, n: int, edges: list[list[int]]) -> int:
        parent = list(range(n))
        parity = [0] * n
        rank = [0] * n

        def find(x: int) -> int:
            if parent[x] == x:
                return x
            p = parent[x]
            parent[x] = find(p)
            parity[x] ^= parity[p]
            return parent[x]

        count = 0
        for u, v, w in edges:
            root_u = find(u)
            root_v = find(v)

            if root_u == root_v:
                if (parity[u] ^ parity[v]) == w:
                    count += 1
            else:
                if rank[root_u] < rank[root_v]:
                    parent[root_u] = root_v
                    parity[root_u] = parity[u] ^ parity[v] ^ w
                else:
                    parent[root_v] = root_u
                    parity[root_v] = parity[u] ^ parity[v] ^ w
                    if rank[root_u] == rank[root_v]:
                        rank[root_u] += 1
                count += 1

        return count
