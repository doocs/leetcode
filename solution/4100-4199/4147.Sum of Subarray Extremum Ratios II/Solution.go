func extremumRatioSum(nums []int) float64 {
	var dfs func(l, r int) float64
	dfs = func(l, r int) float64 {
		if l == r {
			return 1.0
		}
		mid := (l + r) / 2
		L := mid - l + 1
		R := r - mid
		lmx := make([]int, L)
		lmn := make([]int, L)
		rmx := make([]int, R)
		rmn := make([]int, R)
		mx, mn := nums[mid], nums[mid]
		for i := 0; i < L; i++ {
			v := nums[mid-i]
			mx = max(mx, v)
			mn = min(mn, v)
			lmx[i] = mx
			lmn[i] = mn
		}
		mx, mn = nums[mid+1], nums[mid+1]
		for j := 0; j < R; j++ {
			v := nums[mid+1+j]
			mx = max(mx, v)
			mn = min(mn, v)
			rmx[j] = mx
			rmn[j] = mn
		}
		inv := make([]float64, R+1)
		psum := make([]float64, R+1)
		pratio := make([]float64, R+1)
		for j := 0; j < R; j++ {
			inv[j+1] = inv[j] + 1.0/float64(rmn[j])
			psum[j+1] = psum[j] + float64(rmx[j])
			pratio[j+1] = pratio[j] + float64(rmx[j])/float64(rmn[j])
		}
		ans := 0.0
		p1, p2 := -1, -1
		for i := 0; i < L; i++ {
			for p1+1 < R && lmx[i] >= rmx[p1+1] {
				p1++
			}
			for p2+1 < R && lmn[i] <= rmn[p2+1] {
				p2++
			}
			a := min(p1, p2)
			b := max(p1, p2)
			ans += float64(a+1) * float64(lmx[i]) / float64(lmn[i])
			ans += pratio[R] - pratio[b+1]
			if p2 < p1 {
				ans += float64(lmx[i]) * (inv[p1+1] - inv[p2+1])
			} else if p1 < p2 {
				ans += (psum[p2+1] - psum[p1+1]) / float64(lmn[i])
			}
		}
		return ans + dfs(l, mid) + dfs(mid+1, r)
	}
	return dfs(0, len(nums)-1)
}
