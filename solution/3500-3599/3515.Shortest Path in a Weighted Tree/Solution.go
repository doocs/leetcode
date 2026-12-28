func treeQueries(n int, edges [][]int, queries [][]int) []int {
	head := make([]int, n+1)
	for i := range head {
		head[i] = -1
	}
	to := make([]int, 2*n)
	weight := make([]int, 2*n)
	nxt := make([]int, 2*n)
	edgeCnt := 0

	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		to[edgeCnt] = v
		weight[edgeCnt] = w
		nxt[edgeCnt] = head[u]
		head[u] = edgeCnt
		edgeCnt++

		to[edgeCnt] = u
		weight[edgeCnt] = w
		nxt[edgeCnt] = head[v]
		head[v] = edgeCnt
		edgeCnt++
	}

	tin := make([]int, n+1)
	tout := make([]int, n+1)
	depth := make([]int, n+1)
	edgeWeight := make([]int, n+1)
	parent := make([]int, n+1)
	initialDist := make([]int, n+1)

	currEdge := make([]int, n+1)
	copy(currEdge, head)

	stack := make([]int, 0, n)
	stack = append(stack, 1)
	timer := 1
	tin[1] = 1

	for len(stack) > 0 {
		u := stack[len(stack)-1]
		e := currEdge[u]
		if e != -1 {
			currEdge[u] = nxt[e]
			v := to[e]
			w := weight[e]
			if v != parent[u] {
				parent[v] = u
				depth[v] = depth[u] + 1
				edgeWeight[v] = w
				initialDist[v] = initialDist[u] + w
				timer++
				tin[v] = timer
				stack = append(stack, v)
			}
		} else {
			tout[u] = timer
			stack = stack[:len(stack)-1]
		}
	}

	bit := make([]int, n+2)

	bitAdd := func(idx, val int) {
		for ; idx <= n+1; idx += idx & -idx {
			bit[idx] += val
		}
	}

	bitQuery := func(idx int) int {
		s := 0
		for ; idx > 0; idx -= idx & -idx {
			s += bit[idx]
		}
		return s
	}

	ans := make([]int, 0, len(queries))
	for _, q := range queries {
		if q[0] == 1 {
			u, v, wNew := q[1], q[2], q[3]
			c := v
			if depth[u] > depth[v] {
				c = u
			}
			delta := wNew - edgeWeight[c]
			edgeWeight[c] = wNew
			bitAdd(tin[c], delta)
			bitAdd(tout[c]+1, -delta)
		} else {
			x := q[1]
			ans = append(ans, initialDist[x]+bitQuery(tin[x]))
		}
	}

	return ans
}
