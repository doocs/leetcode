func sumOfAncestors(n int, edges [][]int, nums []int) int64 {
	m := 100000
	spf := make([]int, m+1)
	for i := 1; i <= m; i++ {
		spf[i] = i
	}
	for i := 2; i*i <= m; i++ {
		if spf[i] != i {
			continue
		}
		for j := i * i; j <= m; j += i {
			if spf[j] == j {
				spf[j] = i
			}
		}
	}
	shrink := func(x int) int {
		res := 1
		for x > 1 {
			p := spf[x]
			cnt := 0
			for x%p == 0 {
				x /= p
				cnt++
			}
			if cnt%2 == 1 {
				res *= p
			}
		}
		return res
	}
	for i := 0; i < n; i++ {
		nums[i] = shrink(nums[i])
	}
	g := make([][]int, n)
	for _, e := range edges {
		g[e[0]] = append(g[e[0]], e[1])
		g[e[1]] = append(g[e[1]], e[0])
	}
	freq := map[int]int{}
	var ans int64
	stk := [][3]int{{0, -1, 0}}
	for len(stk) > 0 {
		cur := stk[len(stk)-1]
		stk = stk[:len(stk)-1]
		i, fa, state := cur[0], cur[1], cur[2]
		if state == 0 {
			ans += int64(freq[nums[i]])
			freq[nums[i]]++
			stk = append(stk, [3]int{i, fa, 1})
			for _, j := range g[i] {
				if j != fa {
					stk = append(stk, [3]int{j, i, 0})
				}
			}
		} else {
			freq[nums[i]]--
		}
	}
	return ans
}
