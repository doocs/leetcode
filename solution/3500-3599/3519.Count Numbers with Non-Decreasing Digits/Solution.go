func countNumbers(l string, r string, b int) int {
	const MOD = 1_000_000_007

	C := make([][12]int, 405)
	for i := 0; i <= 400; i++ {
		C[i][0] = 1
		limit := i
		if limit > 11 {
			limit = 11
		}
		for j := 1; j <= limit; j++ {
			C[i][j] = (C[i-1][j-1] + C[i-1][j]) % MOD
		}
	}

	toBaseB := func(s string) []int {
		n := len(s)
		num := make([]int, n)
		for i := 0; i < n; i++ {
			num[i] = int(s[i] - '0')
		}

		res := make([]int, 0, 350)
		start := 0
		for start < n {
			rem := 0
			for i := start; i < n; i++ {
				cur := rem*10 + num[i]
				num[i] = cur / b
				rem = cur % b
			}
			res = append(res, rem)
			for start < n && num[start] == 0 {
				start++
			}
		}

		for i, j := 0, len(res)-1; i < j; i, j = i+1, j-1 {
			res[i], res[j] = res[j], res[i]
		}
		return res
	}

	countValidUpTo := func(X []int) int {
		m := len(X)
		ans := 0

		for L := 1; L < m; L++ {
			for d := 1; d < b; d++ {
				rem := L - 1
				k := b - d
				ans = (ans + C[rem+k-1][k-1]) % MOD
			}
		}

		for i := 0; i < m; i++ {
			low := 1
			if i > 0 {
				low = X[i-1]
			}
			high := X[i] - 1
			for d := low; d <= high; d++ {
				rem := m - 1 - i
				k := b - d
				ans = (ans + C[rem+k-1][k-1]) % MOD
			}
			if i > 0 && X[i] < X[i-1] {
				break
			}
			if i == m-1 {
				ans = (ans + 1) % MOD
			}
		}

		return ans
	}

	isValid := func(X []int) bool {
		for i := 1; i < len(X); i++ {
			if X[i] < X[i-1] {
				return false
			}
		}
		return true
	}

	dl := toBaseB(l)
	dr := toBaseB(r)

	right := countValidUpTo(dr)
	left := countValidUpTo(dl)
	validL := 0
	if isValid(dl) {
		validL = 1
	}

	return (right - left + validL + MOD) % MOD
}
