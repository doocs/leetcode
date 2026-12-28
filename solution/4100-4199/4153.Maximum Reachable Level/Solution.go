func maxLevel(x int, fastRate int, slowRate int, t int) int {
	for x < 100 {
		need := slowRate
		if x < 70 {
			need = fastRate
		}
		if t < need {
			break
		}
		t -= need
		x++
	}
	return x
}
