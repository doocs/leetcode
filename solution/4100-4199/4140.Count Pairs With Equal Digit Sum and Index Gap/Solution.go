func countPairs(nums []int, d int) int64 {
	var ans int64 = 0
	g := make(map[int][]int)
	for i, x := range nums {
		y := 0
		for x > 0 {
			y += x % 10
			x /= 10
		}
		g[y] = append(g[y], i)
		list := g[y]
		j := sort.SearchInts(list, i-d+1)
		ans += int64(j)
	}
	return ans
}
