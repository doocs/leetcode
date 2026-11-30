func findMirrorException(nums []int) int {
	st := make(map[int]bool)
	for _, x := range nums {
		st[x] = true
	}
	for _, x := range nums {
		y, t := 0, x
		for t > 0 {
			y = y*10 + t%10
			t /= 10
		}
		if !st[y] {
			return x
		}
	}
	return -1
}
