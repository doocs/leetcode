func extremumRatioSum(nums []int) float64 {
	ans := 0.0
	n := len(nums)
	for i := 0; i < n; i++ {
		mx, mn := 0, 100
		for j := i; j < n; j++ {
			mx = max(mx, nums[j])
			mn = min(mn, nums[j])
			ans += float64(mx) / float64(mn)
		}
	}
	return ans
}
