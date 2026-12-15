const mx = 10_000_001

var isPrime [mx]bool

func init() {
	for i := 2; i < mx; i++ {
		isPrime[i] = true
	}
	for i := 2; i*i < mx; i++ {
		if isPrime[i] {
			for j := i * i; j < mx; j += i {
				isPrime[j] = false
			}
		}
	}
}

func longestGoodSubsequence(nums []int) int {
	n := len(nums)
	f := make([]int, n)
	for i := range f {
		f[i] = 1
	}
	ans := 1
	for i, x := range nums {
		for j := range i {
			d := x - nums[j]
			if d < 0 {
				d = -d
			}
			if isPrime[d] {
				f[i] = max(f[i], f[j]+1)
				ans = max(ans, f[i])
			}
		}
	}
	return ans
}
