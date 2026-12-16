func minMoves(start []int, target []int) int {
	sr, sc := start[0], start[1]
	tr, tc := target[0], target[1]
	if sc == tc && tr >= sr {
		d := tr - sr
		if sr == 2 && d >= 2 {
			d--
		}
		return d
	}
	moves := 8 - sr
	if sr == 2 {
		moves--
	}
	dr, dc := abs(8-tr), abs(sc-tc)
	if dr == 0 && dc == 0 {
		return moves
	}
	if dr == 0 || dc == 0 || dr == dc || dr == 1 && dc == 2 || dr == 2 && dc == 1 {
		return moves + 1
	}
	return moves + 2
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
