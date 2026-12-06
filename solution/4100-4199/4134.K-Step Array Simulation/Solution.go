func simulateArray(nums []int, k int) []int {
	updated := slices.Clone(nums)
	n := len(nums)
	for t := 0; t < k; t++ {
		for i, x := range nums {
			if i > 0 && x > nums[i-1] {
				updated[i]++
			}
			if i < n-1 && x <= nums[i+1] {
				updated[i]--
			}
		}
		nums = slices.Clone(updated)
	}
	return nums
}
