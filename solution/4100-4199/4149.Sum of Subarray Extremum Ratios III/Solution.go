func extremumRatioSum(nums []int) int64 {
	ans, cnt := int64(1), int64(1)
	for i := 1; i < len(nums); i++ {
		if nums[i-1] == nums[i] {
			cnt++
		} else {
			cnt = 1
		}
		ans += cnt
	}
	return ans
}
