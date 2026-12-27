func findPermutationDifference(s string, t string) int64 {
	var pos [26][]int
	for i, c := range t {
		pos[c-'a'] = append(pos[c-'a'], i)
	}
	var idx [26]int
	var ans int64
	for i, c := range s {
		k := c - 'a'
		j := pos[k][idx[k]]
		idx[k]++
		ans += int64(abs(i - j))
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
