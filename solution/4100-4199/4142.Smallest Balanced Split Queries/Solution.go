func balancedSplits(s string, queries []string) []int {
	n := len(s)
	first := make([]int, 26)
	last := make([]int, 26)
	for i := range first {
		first[i] = -1
		last[i] = -1
	}

	for i := 0; i < n; i++ {
		c := int(s[i] - 'a')
		if first[c] == -1 {
			first[c] = i
		}
		last[c] = i
	}

	memo := make([][26]int, 26)
	for i := range memo {
		for j := range memo[i] {
			memo[i][j] = -2
		}
	}

	curFirst := make([]int, 26)
	curLast := make([]int, 26)
	qLen := len(queries)
	ans := make([]int, qLen)

	for k := 0; k < qLen; k++ {
		c := int(queries[k][0] - 'a')
		d := int(queries[k][1] - 'a')

		if memo[c][d] != -2 {
			ans[k] = memo[c][d]
			continue
		}

		m := 0
		for x := c; x <= d; x++ {
			if first[x] != -1 {
				curFirst[m] = first[x]
				curLast[m] = last[x]
				m++
			}
		}

		if m == 0 {
			memo[c][d] = 0
			ans[k] = 0
			continue
		}

		d0 := 0
		for j := 0; j < m; j++ {
			if curFirst[j] <= 0 {
				d0++
			}
			if curLast[j] > 0 {
				d0--
			}
		}

		if d0 > 0 {
			memo[c][d] = -1
			ans[k] = -1
			continue
		}
		if d0 == 0 {
			memo[c][d] = 0
			ans[k] = 0
			continue
		}

		dEnd := 0
		end := n - 2
		for j := 0; j < m; j++ {
			if curFirst[j] <= end {
				dEnd++
			}
			if curLast[j] > end {
				dEnd--
			}
		}

		if dEnd < 0 {
			memo[c][d] = -1
			ans[k] = -1
			continue
		}

		lo, hi := 1, end
		for lo < hi {
			mid := (lo + hi) >> 1
			diff := 0
			for j := 0; j < m; j++ {
				if curFirst[j] <= mid {
					diff++
				}
				if curLast[j] > mid {
					diff--
				}
			}
			if diff >= 0 {
				hi = mid
			} else {
				lo = mid + 1
			}
		}

		finalDiff := 0
		for j := 0; j < m; j++ {
			if curFirst[j] <= lo {
				finalDiff++
			}
			if curLast[j] > lo {
				finalDiff--
			}
		}

		if finalDiff == 0 {
			memo[c][d] = lo
		} else {
			memo[c][d] = -1
		}
		ans[k] = memo[c][d]
	}

	return ans
}
