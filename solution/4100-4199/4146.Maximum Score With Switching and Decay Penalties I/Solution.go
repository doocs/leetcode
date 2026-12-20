func maxScore(events [][]int, transitionCost [][]int, decay []int) int64 {
	n := len(events)
	inf := int64(1) << 60
	f := make([][][]int64, n)
	for i := range f {
		f[i] = make([][]int64, 3)
		for cur := 0; cur < 3; cur++ {
			f[i][cur] = make([]int64, n+1)
			for k := range f[i][cur] {
				f[i][cur][k] = -inf
			}
		}
	}
	for cur := 0; cur < 3; cur++ {
		f[0][cur][1] = int64(events[0][cur])
	}
	for i := 1; i < n; i++ {
		for cur := 0; cur < 3; cur++ {
			for prev := 0; prev < 3; prev++ {
				if cur != prev {
					best := -inf
					for k := 1; k <= i; k++ {
						best = max(best, f[i-1][prev][k])
					}
					score := int64(events[i][cur]) - int64(transitionCost[prev][cur])
					f[i][cur][1] = max(f[i][cur][1], best+score)
				} else {
					for k := 1; k <= i; k++ {
						score := int64(events[i][cur]) - int64(decay[cur])*int64(k)
						f[i][cur][k+1] = max(f[i][cur][k+1], f[i-1][cur][k]+score)
					}
				}
			}
		}
	}
	ans := -inf
	for cur := 0; cur < 3; cur++ {
		for k := 1; k <= n; k++ {
			ans = max(ans, f[n-1][cur][k])
		}
	}
	return ans
}
