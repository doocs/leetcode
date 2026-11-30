const mod = 1_000_000_007

func countValidStrings(n int, k int) int {
	return pow(26, k) * pow(25, n-k) % mod
}

func pow(x, n int) int {
	res := 1
	for n > 0 {
		if n&1 == 1 {
			res = res * x % mod
		}
		x = x * x % mod
		n >>= 1
	}
	return res
}
