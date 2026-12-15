func findFarmland(land [][]int) [][]int {
	m, n := len(land), len(land[0])
	var ans [][]int
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if land[i][j] == 0 {
				continue
			}
			y := j
			for y+1 < n && land[i][y+1] == 1 {
				y++
			}
			if i == 0 || land[i-1][j] == 0 {
				x := i
				for x+1 < m && land[x+1][j] == 1 {
					x++
				}
				ans = append(ans, []int{i, j, x, y})
			}
			j = y
		}
	}
	return ans
}
