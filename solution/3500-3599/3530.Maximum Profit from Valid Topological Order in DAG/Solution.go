func maxProfit(n int, edges [][]int, score []int) int {
	if len(edges) == 0 {
		sort.Ints(score)
		profit := 0
		for i, s := range score {
			profit += s * (i + 1)
		}
		return profit
	}

	req := make([]uint32, n)
	for _, e := range edges {
		req[e[1]] |= 1 << e[0]
	}
	for k := 0; k < n; k++ {
		for i := 0; i < n; i++ {
			if (req[i]>>k)&1 == 1 {
				req[i] |= req[k]
			}
		}
	}

	groups := make([]uint32, n)
	for i := 0; i < n; i++ {
		groups[bits.OnesCount32(req[i])] |= 1 << i
	}

	weight := make([]int, n)
	deps := make([]uint32, n)
	bit := make([]uint32, n)

	rank := 0
	for count := 0; count < n; count++ {
		for x := groups[count]; x != 0; x &= x - 1 {
			i := bits.TrailingZeros32(x)
			bit[i] = 1 << rank
			weight[rank] = score[i]
			for y := req[i]; y != 0; y &= y - 1 {
				deps[rank] |= bit[bits.TrailingZeros32(y)]
			}
			rank++
		}
	}

	dp := make([]int, 1<<n)
	var required [33]uint32
	all := uint32((1 << n) - 1)

	for visited, last := uint32(0), uint32(0); visited != all; {
		i := bits.TrailingZeros32(^visited)
		higher := last & (visited + 1)
		required[i] = deps[i] | required[bits.TrailingZeros32(higher)]
		last = higher | (1 << i)
		visited = last | required[i]

		best := 0
		pos := bits.OnesCount32(visited)
		for x := last; x != 0; x &= x - 1 {
			j := bits.TrailingZeros32(x)
			prev := visited ^ (1 << j)
			val := dp[prev] + weight[j]*pos
			if val > best {
				best = val
			}
		}
		dp[visited] = best
	}

	return dp[all]
}
