func countValidSubstrings(s string) int64 {
	a, b, c := -1, -1, -1
	var res int64 = 0
	n := len(s)

	for i := 0; i < n; i++ {
		v := s[i]
		if v == 'a' {
			a = i
		} else if v == 'b' {
			b = a
		} else {
			c = b
		}
		res += int64(i - c)
	}

	return res
}
