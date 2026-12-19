func numberOfEdgesAdded(n int, edges [][]int) int {
	parent := make([]int, n)
	parity := make([]uint8, n)
	rank := make([]uint8, n)

	for i := 0; i < n; i++ {
		parent[i] = i
	}

	var find func(x int) int
	find = func(x int) int {
		if parent[x] == x {
			return x
		}
		p := parent[x]
		parent[x] = find(p)
		parity[x] ^= parity[p]
		return parent[x]
	}

	count := 0
	for _, edge := range edges {
		u, v, w := edge[0], edge[1], uint8(edge[2])
		rootU := find(u)
		rootV := find(v)

		if rootU == rootV {
			if (parity[u] ^ parity[v]) == w {
				count++
			}
		} else {
			if rank[rootU] < rank[rootV] {
				parent[rootU] = rootV
				parity[rootU] = parity[u] ^ parity[v] ^ w
			} else {
				parent[rootV] = rootU
				parity[rootV] = parity[u] ^ parity[v] ^ w
				if rank[rootU] == rank[rootV] {
					rank[rootU]++
				}
			}
			count++
		}
	}

	return count
}
