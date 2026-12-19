func countArrays(digitSum []int) int {
	const MOD = 1_000_000_007

	for _, d := range digitSum {
		if d > 31 {
			return 0
		}
	}

	numsWithSum := make([][]int, 32)
	for i := 0; i <= 5000; i++ {
		s, temp := 0, i
		for temp > 0 {
			s += temp % 10
			temp /= 10
		}
		numsWithSum[s] = append(numsWithSum[s], i)
	}

	first := numsWithSum[digitSum[0]]
	if len(first) == 0 {
		return 0
	}

	dp := make([]int, len(first))
	for i := range dp {
		dp[i] = 1
	}

	for i := 1; i < len(digitSum); i++ {
		prevNums := numsWithSum[digitSum[i-1]]
		currNums := numsWithSum[digitSum[i]]

		if len(currNums) == 0 {
			return 0
		}

		nextDp := make([]int, len(currNums))
		runningSum := 0
		j := 0

		for k := 0; k < len(currNums); k++ {
			for j < len(prevNums) && prevNums[j] <= currNums[k] {
				runningSum += dp[j]
				if runningSum >= MOD {
					runningSum -= MOD
				}
				j++
			}
			nextDp[k] = runningSum
		}

		if j == 0 {
			return 0
		}
		dp = nextDp
	}

	total := 0
	for _, val := range dp {
		total += val
		if total >= MOD {
			total -= MOD
		}
	}

	return total
}
