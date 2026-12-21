func countSuffix(nums []int, target []int) []int {
	n, m := len(nums), len(target)
	length := m - n + 1
	ans := make([]int, length)

	z := make([]int, n)
	z[0] = n
	l, r := 0, 0
	for i := 1; i < n; i++ {
		if i <= r {
			rem := r - i + 1
			if z[i-l] < rem {
				z[i] = z[i-l]
			} else {
				z[i] = rem
			}
		}
		for i+z[i] < n && nums[z[i]] == nums[i+z[i]] {
			z[i]++
		}
		if i+z[i]-1 > r {
			l = i
			r = i + z[i] - 1
		}
	}

	freq := make([]int, 100001)
	nonZero := 0

	for _, x := range nums {
		if freq[x] == 0 {
			nonZero++
		}
		freq[x]++
		if freq[x] == 0 {
			nonZero--
		}
	}

	for i := 0; i < n; i++ {
		x := target[i]
		if freq[x] == 0 {
			nonZero++
		}
		freq[x]--
		if freq[x] == 0 {
			nonZero--
		}
	}

	lastBad := -1
	if n > 1 {
		for j := 0; j < n-1; j++ {
			if target[j] < target[j+1] {
				lastBad = j
			}
		}
	}

	left, right := 0, -1
	for k := 0; k < length; k++ {
		if k > 0 && n > 1 {
			if target[k+n-2] < target[k+n-1] {
				lastBad = k + n - 2
			}
		}

		lcp := 0
		if k <= right {
			kPrime := k - left
			if z[kPrime] < right-k+1 {
				lcp = z[kPrime]
			} else {
				lcp = right - k + 1
				for k+lcp < m && lcp < n && target[k+lcp] == nums[lcp] {
					lcp++
				}
				left = k
				right = k + lcp - 1
			}
		} else {
			for k+lcp < m && lcp < n && target[k+lcp] == nums[lcp] {
				lcp++
			}
			left = k
			right = k + lcp - 1
		}

		if nonZero == 0 {
			lower := 0
			if n > 1 && lastBad >= k {
				lower = lastBad - k + 1
			}
			upper := lcp
			if n-1 < upper {
				upper = n - 1
			}
			if lower <= upper {
				ans[k] = upper - lower + 1
			}
		}

		if k+n < m {
			out := target[k]
			if freq[out] == 0 {
				nonZero++
			}
			freq[out]++
			if freq[out] == 0 {
				nonZero--
			}

			in := target[k+n]
			if freq[in] == 0 {
				nonZero++
			}
			freq[in]--
			if freq[in] == 0 {
				nonZero--
			}
		}
	}

	return ans
}
