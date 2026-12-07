func longestMirrorSubsequence(nums []int) int {
	n := len(nums)
	mn, mx := nums[0], nums[0]
	for _, x := range nums {
		mn = min(mn, x)
		mx = max(mx, x)
	}

	v := mx - mn
	m := n / 2 * v
	w := m*2 + 1
	const inf = 1000000000

	prev := make([][]int, n)
	for i := range prev {
		prev[i] = make([]int, w)
		for k := range prev[i] {
			prev[i][k] = -inf
		}
		prev[i][m] = 1
	}

	var prev2 [][]int

	for length := 2; length <= n; length++ {
		sz := n - length + 1
		cur := make([][]int, sz)
		for i := range cur {
			cur[i] = make([]int, w)
			for k := range cur[i] {
				cur[i][k] = -inf
			}
		}

		bound := length / 2 * v
		lo := m - bound
		hi := m + bound

		for i := 0; i < sz; i++ {
			j := i + length - 1
			delta := nums[i] - nums[j]
			cur[i][delta+m] = 2

			for k := lo; k <= hi; k++ {
				cur[i][k] = max(
					cur[i][k],
					prev[i][k],
					prev[i+1][k],
				)

				kk := k - delta
				if length >= 3 && kk >= 0 && kk < w {
					cur[i][k] = max(
						cur[i][k],
						prev2[i+1][kk]+2,
					)
				}
			}
		}

		prev2 = prev
		prev = cur
	}

	return prev[0][m]
}
