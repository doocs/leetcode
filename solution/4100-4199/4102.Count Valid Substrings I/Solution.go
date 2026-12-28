func countValidSubstrings(s string) int64 {
	var count int64 = 0
	lastInvalid := -1
	n := len(s)

	for j := 0; j < n; j++ {
		if s[j] == 'c' && j >= 2 && s[j-1] == 'b' && s[j-2] == 'a' {
			lastInvalid = j - 2
		}
		count += int64(j - lastInvalid)
	}

	return count
}
