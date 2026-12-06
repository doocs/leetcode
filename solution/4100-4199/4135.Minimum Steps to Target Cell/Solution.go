func minStepsToTarget(grid [][]int, target []int) int {
	dirs := [5]int{-1, 0, 1, 0, -1}
	m, n := len(grid), len(grid[0])
	vis := make([][]bool, m)
	for i := range vis {
		vis[i] = make([]bool, n)
	}

	type pair struct {
		x, y int
	}
	q := []pair{}

	for i, row := range grid {
		for j, x := range row {
			a := i == 0 && (x>>0&1) == 1
			b := i == m-1 && (x>>2&1) == 1
			c := j == 0 && (x>>3&1) == 1
			d := j == n-1 && (x>>1&1) == 1
			if a || b || c || d {
				vis[i][j] = true
				q = append(q, pair{i, j})
			}
		}
	}

	ans := 1
	for len(q) > 0 {
		nq := []pair{}
		for _, p := range q {
			i, j := p.x, p.y
			if i == target[0] && j == target[1] {
				return ans
			}
			for k := 0; k < 4; k++ {
				if grid[i][j]>>k&1 == 1 {
					x, y := i+dirs[k], j+dirs[k+1]
					if x >= 0 && x < m && y >= 0 && y < n && !vis[x][y] {
						vis[x][y] = true
						nq = append(nq, pair{x, y})
					}
				}
			}
		}
		q = nq
		ans++
	}
	return -1
}
