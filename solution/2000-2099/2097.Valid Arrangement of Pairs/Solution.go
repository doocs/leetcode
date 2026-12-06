func validArrangement(pairs [][]int) [][]int {
	g := map[int][]int{}
	indeg := map[int]int{}

	for _, p := range pairs {
		u, v := p[0], p[1]
		g[u] = append(g[u], v)
		indeg[v]++
	}

	start := pairs[0][0]
	for u, vs := range g {
		if len(vs) == indeg[u]+1 {
			start = u
			break
		}
	}

	ans := [][]int{}
	var dfs func(int)
	dfs = func(u int) {
		for len(g[u]) > 0 {
			vs := g[u]
			v := vs[len(vs)-1]
			g[u] = vs[:len(vs)-1]
			dfs(v)
			ans = append(ans, []int{u, v})
		}
	}

	dfs(start)

	for i, j := 0, len(ans)-1; i < j; i, j = i+1, j-1 {
		ans[i], ans[j] = ans[j], ans[i]
	}
	return ans
}
