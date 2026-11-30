func maxRevenue(positions []int, revenue []int, gap int, boost int) int64 {
	n := len(positions)
	left := make([]int64, n+1)
	right := make([]int64, n+1)

	for i, pos := range positions {
		k := sort.SearchInts(positions, pos-gap+1)
		left[i+1] = max(left[i], left[k]+int64(revenue[i]))
	}

	for i := n - 1; i >= 0; i-- {
		k := sort.SearchInts(positions, positions[i]+gap)
		right[i] = max(right[i+1], int64(revenue[i])+right[k])
	}

	ans := left[n]
	for i, pos := range positions {
		l := sort.SearchInts(positions, pos-gap*2+1)
		r := sort.SearchInts(positions, pos+gap*2)
		ans = max(ans, left[l]+int64(boost)*int64(revenue[i])+right[r])
	}
	return ans
}
