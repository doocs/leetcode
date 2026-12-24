func countGoodArrays(nums []int) int {
	const mod = 1000000007
	mx := slices.Max(nums)
	n := len(nums)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, mx+2)
	}
	for j := 1; j <= nums[0]; j++ {
		f[0][j] = 1
	}
	for i := 1; i < n; i++ {
		for j := 1; j <= nums[i]; j++ {
			f[i][j] = (f[i-1][j-1] + f[i-1][j] + f[i-1][j+1]) % mod
		}
	}
	ans := 0
	for j := 1; j <= nums[n-1]; j++ {
		ans = (ans + f[n-1][j]) % mod
	}
	return ans
}
