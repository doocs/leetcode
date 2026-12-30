func countCells(grid [][]byte, pattern string) int {
	m, n := len(grid), len(grid[0])
	L := len(pattern)
	mn := m * n
	if L > mn {
		return 0
	}

	// 1. Compute KMP pi array for pattern
	pi := make([]int, L)
	for i, j := 1, 0; i < L; i++ {
		for j > 0 && pattern[i] != pattern[j] {
			j = pi[j-1]
		}
		if pattern[i] == pattern[j] {
			j++
		}
		pi[i] = j
	}

	// 2. Horizontal KMP stream
	horiz := make([]byte, mn)
	j := 0
	for r := 0; r < m; r++ {
		rOffset := r * n
		for c := 0; c < n; c++ {
			ch := grid[r][c]
			for j > 0 && ch != pattern[j] {
				j = pi[j-1]
			}
			if ch == pattern[j] {
				j++
			}
			if j == L {
				horiz[rOffset+c] = 1
				j = pi[j-1]
			}
		}
	}

	// Horizontal backward coverage sweep
	rem := 0
	for i := mn - 1; i >= 0; i-- {
		if horiz[i] == 1 {
			if L > rem {
				rem = L
			}
		}
		if rem > 0 {
			horiz[i] = 1
			rem--
		} else {
			horiz[i] = 0
		}
	}

	// 3. Vertical KMP stream
	vert := make([]byte, mn)
	j = 0
	for c := 0; c < n; c++ {
		cOffset := c * m
		for r := 0; r < m; r++ {
			ch := grid[r][c]
			for j > 0 && ch != pattern[j] {
				j = pi[j-1]
			}
			if ch == pattern[j] {
				j++
			}
			if j == L {
				vert[cOffset+r] = 1
				j = pi[j-1]
			}
		}
	}

	// Vertical backward coverage sweep and intersection check
	ans := 0
	rem = 0
	for i := mn - 1; i >= 0; i-- {
		if vert[i] == 1 {
			if L > rem {
				rem = L
			}
		}
		if rem > 0 {
			c := i / m
			r := i % m
			if horiz[r*n+c] == 1 {
				ans++
			}
			rem--
		}
	}

	return ans
}
