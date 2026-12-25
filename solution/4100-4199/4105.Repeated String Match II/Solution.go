func repeatedStringMatch(a string, b string, x int, y int) bool {
	n, m := int64(len(a)), int64(len(b))
	if n*int64(x) < m*int64(y) {
		return false
	}

	repeatCount := int64(y)
	if bound := n/m + 2; bound < repeatCount {
		repeatCount = bound
	}
	s := strings.Repeat(b, int(repeatCount))

	diff := n*int64(x) - m*int64(y)
	minOffset := n - 1
	if diff < minOffset {
		minOffset = diff
	}
	endLen := int(minOffset) + len(s)

	k := (endLen + int(n) - 1) / int(n)
	t := strings.Repeat(a, k)[:endLen]

	return strings.Contains(t, s)
}
