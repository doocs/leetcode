func countSubarrays(nums []int) int64 {
	type State struct {
		v, g, cnt int64
	}
	gcd := func(a, b int64) int64 {
		for b != 0 {
			a, b = b, a%b
		}
		return a
	}
	var ans int64
	pre := []State{}
	for _, x := range nums {
		cur := []State{{int64(x), int64(x), 1}}
		for _, p := range pre {
			v := p.v & int64(x)
			g := gcd(p.g, int64(x))
			last := &cur[len(cur)-1]
			if last.v == v && last.g == g {
				last.cnt += p.cnt
			} else {
				cur = append(cur, State{v, g, p.cnt})
			}
		}
		for _, p := range cur {
			if p.v == p.g {
				ans += p.cnt
			}
		}
		pre = cur
	}
	return ans
}
