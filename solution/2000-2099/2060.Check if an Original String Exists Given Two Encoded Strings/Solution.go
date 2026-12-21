func possiblyEquals(s1 string, s2 string) bool {
	n, m := len(s1), len(s2)
	visited := make([]bool, (n+1)*(m+1)*2001)

	isDigit := func(b byte) bool {
		return b >= '0' && b <= '9'
	}

	var dfs func(i, j, diff int) bool
	dfs = func(i, j, diff int) bool {
		if i == n && j == m {
			return diff == 0
		}
		idx := (i*(m+1)+j)*2001 + (diff + 1000)
		if visited[idx] {
			return false
		}
		visited[idx] = true

		if diff > 0 {
			if j < m && isDigit(s2[j]) {
				val := 0
				for k := j; k < j+3 && k < m && isDigit(s2[k]); k++ {
					val = val*10 + int(s2[k]-'0')
					if dfs(i, k+1, diff-val) {
						return true
					}
				}
			} else if j < m && !isDigit(s2[j]) {
				if dfs(i, j+1, diff-1) {
					return true
				}
			}
			return false
		}

		if diff < 0 {
			if i < n && isDigit(s1[i]) {
				val := 0
				for k := i; k < i+3 && k < n && isDigit(s1[k]); k++ {
					val = val*10 + int(s1[k]-'0')
					if dfs(k+1, j, diff+val) {
						return true
					}
				}
			} else if i < n && !isDigit(s1[i]) {
				if dfs(i+1, j, diff+1) {
					return true
				}
			}
			return false
		}

		if i < n && isDigit(s1[i]) {
			val := 0
			for k := i; k < i+3 && k < n && isDigit(s1[k]); k++ {
				val = val*10 + int(s1[k]-'0')
				if dfs(k+1, j, diff+val) {
					return true
				}
			}
		}
		if j < m && isDigit(s2[j]) {
			val := 0
			for k := j; k < j+3 && k < m && isDigit(s2[k]); k++ {
				val = val*10 + int(s2[k]-'0')
				if dfs(i, k+1, diff-val) {
					return true
				}
			}
		}
		if i < n && j < m && !isDigit(s1[i]) && !isDigit(s2[j]) && s1[i] == s2[j] {
			if dfs(i+1, j+1, 0) {
				return true
			}
		}

		return false
	}

	return dfs(0, 0, 0)
}
