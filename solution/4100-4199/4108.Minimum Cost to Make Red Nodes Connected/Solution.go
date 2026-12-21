package main

func minCost(n int, colors string, edges [][]int) int64 {
	if n == 1 {
		return 0
	}

	m := 2 * (n - 1)
	head := make([]int, n)
	for i := range head {
		head[i] = -1
	}
	to := make([]int, m)
	nxt := make([]int, m)
	edgeCnt := 0

	for _, e := range edges {
		u, v := e[0], e[1]
		to[edgeCnt] = v
		nxt[edgeCnt] = head[u]
		head[u] = edgeCnt
		edgeCnt++

		to[edgeCnt] = u
		nxt[edgeCnt] = head[v]
		head[v] = edgeCnt
		edgeCnt++
	}

	order := make([]int, n)
	parent := make([]int, n)
	parent[0] = -1
	headQ, tailQ := 0, 0
	order[tailQ] = 0
	tailQ++

	for headQ < tailQ {
		u := order[headQ]
		headQ++
		for e := head[u]; e != -1; e = nxt[e] {
			v := to[e]
			if v != parent[u] {
				parent[v] = u
				order[tailQ] = v
				tailQ++
			}
		}
	}

	size := make([]int, n)
	for i := range size {
		size[i] = 1
	}
	sum0 := make([]int64, n)
	sum1 := make([]int64, n)
	const INF int64 = 1e16
	minDiff := make([]int64, n)
	for i := range minDiff {
		minDiff[i] = INF
	}

	for i := n - 1; i >= 0; i-- {
		u := order[i]
		sz := int64(size[u])
		var makeRed, makeBlue int64
		if colors[u] == 'R' {
			makeRed = 0
			makeBlue = sz
		} else {
			makeRed = sz
			makeBlue = 0
		}

		dp0 := makeBlue + sum0[u]
		dp1 := makeRed + sum1[u]
		dp2 := INF
		if minDiff[u] < INF {
			dp2 = dp0 + minDiff[u]
		}

		if u == 0 {
			ans := dp0
			if dp1 < ans {
				ans = dp1
			}
			if dp2 < ans {
				ans = dp2
			}
			return ans
		}

		p := parent[u]
		size[p] += size[u]
		sum0[p] += dp0

		min01 := dp0
		if dp1 < min01 {
			min01 = dp1
		}
		sum1[p] += min01

		min12 := dp1
		if dp2 < min12 {
			min12 = dp2
		}
		diff := min12 - dp0
		if diff < minDiff[p] {
			minDiff[p] = diff
		}
	}

	return 0
}
