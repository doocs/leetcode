func minOperations(nums []int) int {
	p := map[int]int{}

	var find func(int) int
	find = func(x int) int {
		if _, ok := p[x]; !ok {
			p[x] = x
		}
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}

	ans, n := 0, len(nums)
	for i := 0; i < n/2; i++ {
		x, y := nums[i], nums[n-i-1]
		if x != y {
			px, py := find(x), find(y)
			if px != py {
				p[px] = py
				ans++
			}
		}
	}
	return ans
}
