func rearrangeArray(nums []int, k int64) []int {
	sort.Ints(nums)
	n := len(nums)
	var s int64
	for i, x := range nums {
		s += int64(x)
		if s < k {
			continue
		}
		if s > k {
			break
		}
		if i == n-1 || nums[0] == nums[n-1] {
			return []int{}
		}
		if nums[i] == nums[n-1] {
			nums[i], nums[0] = nums[0], nums[i]
		}
		nums[i], nums[n-1] = nums[n-1], nums[i]
	}
	return nums
}
