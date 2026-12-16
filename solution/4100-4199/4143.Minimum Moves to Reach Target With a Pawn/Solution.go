func minMoves(start []int, target []int) int {
	sr, sc := start[0], start[1]
	tr, tc := target[0], target[1]
	if sr == tr && sc == tc {
		return 0
	}
	ans := int(1e9)
	if sc == tc && tr > sr {
		if sr == 2 {
			if tr == 3 {
				ans = 1
			} else {
				ans = tr - 3
			}
		} else {
			ans = tr - sr
		}
	}
	pawn := 8 - sr
	if sr == 8 {
		pawn = 0
	} else if sr == 2 {
		pawn = 5
	}
	if tr == 8 && tc == sc {
		return min(ans, pawn)
	}
	rook := 2
	if tr == 8 || tc == sc {
		rook = 1
	}
	bishop := int(1e9)
	if (8+sc)%2 == (tr+tc)%2 {
		if abs(8-tr) == abs(sc-tc) {
			bishop = 1
		} else {
			bishop = 2
		}
	}
	queen := 2
	if tr == 8 || tc == sc || abs(8-tr) == abs(sc-tc) {
		queen = 1
	}
	piece := min(min(rook, bishop), min(queen, knight(8, sc, tr, tc)))
	return min(ans, pawn+piece)
}

func knight(r1, c1, r2, c2 int) int {
	dx := []int{1, 1, 2, 2, -1, -1, -2, -2}
	dy := []int{2, -2, 1, -1, 2, -2, 1, -1}
	dist := [9][9]int{}
	for i := 1; i <= 8; i++ {
		for j := 1; j <= 8; j++ {
			dist[i][j] = -1
		}
	}
	dist[r1][c1] = 0
	q := [][2]int{{r1, c1}}
	for len(q) > 0 {
		r, c := q[0][0], q[0][1]
		q = q[1:]
		for k := 0; k < 8; k++ {
			nr, nc := r+dx[k], c+dy[k]
			if nr >= 1 && nr <= 8 && nc >= 1 && nc <= 8 && dist[nr][nc] < 0 {
				dist[nr][nc] = dist[r][c] + 1
				if nr == r2 && nc == c2 {
					return dist[nr][nc]
				}
				q = append(q, [2]int{nr, nc})
			}
		}
	}
	return int(1e9)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
