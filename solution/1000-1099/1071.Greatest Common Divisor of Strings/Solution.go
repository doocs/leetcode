func gcdOfStrings(str1 string, str2 string) string {
	m, n := len(str1), len(str2)
	g := gcd(m, n)

	for i := 0; i < g; i++ {
		if str1[i] != str2[i] {
			return ""
		}
	}
	for i := g; i < m; i++ {
		if str1[i] != str1[i-g] {
			return ""
		}
	}
	for i := g; i < n; i++ {
		if str2[i] != str2[i-g] {
			return ""
		}
	}

	return str1[:g]
}

func gcd(a, b int) int {
	for b != 0 {
		a, b = b, a%b
	}
	return a
}
