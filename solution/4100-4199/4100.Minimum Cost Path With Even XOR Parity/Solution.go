package main

func minActivationCost(edges [][]int, values []int) int {
	n := len(values)
	parity := make([]byte, n)
	for i, v := range values {
		parity[i] = byte(bits.OnesCount(uint(v)) & 1)
	}

	const INF = 2000000001
	best := make([]int, n)
	for i := range best {
		best[i] = INF
	}

	ans := INF

	for _, e := range edges {
		u, v, cost := e[0], e[1], e[2]
		if cost >= ans {
			continue
		}

		pu := parity[u]
		pv := parity[v]

		if pu == pv {
			ans = cost
		} else {
			center := u
			if pu != 0 {
				center = v
			}
			b := best[center]
			if b != INF {
				if b+cost < ans {
					ans = b + cost
				}
			}
			if cost < b {
				best[center] = cost
			}
		}
	}

	if ans == INF {
		return -1
	}
	return ans
}

func minCost(edges [][]int, values []int) int {
	return minActivationCost(edges, values)
}
