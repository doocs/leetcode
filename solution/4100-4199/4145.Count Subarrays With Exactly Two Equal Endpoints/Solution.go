func countSubarrays(nums []int) int {
	st := map[int]bool{}
	ans := 0
	for _, x := range nums {
		if st[x] {
			ans++
		} else {
			st[x] = true
		}
	}
	return ans
}
