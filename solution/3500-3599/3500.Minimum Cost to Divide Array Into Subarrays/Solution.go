func minimumCost(nums []int, cost []int, k int) int64 {
	n := len(nums)
	prefN := make([]int64, n+1)
	prefC := make([]int64, n+1)
	for i := 0; i < n; i++ {
		prefN[i+1] = prefN[i] + int64(nums[i])
		prefC[i+1] = prefC[i] + int64(cost[i])
	}

	dp := make([]int64, n+1)
	q := make([]int, n+1)
	head, tail := 0, 0

	eval := func(i int, x int64) int64 {
		return dp[i] - prefC[i]*x
	}

	isRedundant := func(l1, l2, l3 int) bool {
		x23 := float64(dp[l3]-dp[l2]) / float64(prefC[l3]-prefC[l2])
		x12 := float64(dp[l2]-dp[l1]) / float64(prefC[l2]-prefC[l1])
		return x23 <= x12
	}

	q[tail] = 0
	tail++

	for j := 1; j <= n; j++ {
		x := prefN[j] + int64(k)

		for head+1 < tail && eval(q[head], x) >= eval(q[head+1], x) {
			head++
		}

		best := q[head]
		dp[j] = prefN[j]*prefC[j] + int64(k)*prefC[n] + eval(best, x)

		for tail-head >= 2 && isRedundant(q[tail-2], q[tail-1], j) {
			tail--
		}
		q[tail] = j
		tail++
	}

	return dp[n]
}
