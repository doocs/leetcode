func maxProduct(nums []int, k int, limit int) int {
	totalSum := 0
	hasZero := false
	for _, x := range nums {
		totalSum += x
		if x == 0 {
			hasZero = true
		}
	}
	if k > totalSum || k < -totalSum {
		return -1
	}

	const W = 57
	const OFFSET = 1800

	shiftLeftAndOr := func(src []uint64, shift int, dst []uint64) {
		rshift := 64 - shift
		dst[0] |= (src[0] << shift)
		for i := 1; i < W; i++ {
			dst[i] |= (src[i] << shift) | (src[i-1] >> rshift)
		}
	}

	shiftRightAndOr := func(src []uint64, shift int, dst []uint64) {
		lshift := 64 - shift
		for i := 0; i < W-1; i++ {
			dst[i] |= (src[i] >> shift) | (src[i+1] << lshift)
		}
		dst[W-1] |= (src[W-1] >> shift)
	}

	setBit := func(arr []uint64, bit int) {
		arr[bit>>6] |= (1 << (bit & 63))
	}

	testBit := func(arr []uint64, bit int) bool {
		return (arr[bit>>6] & (1 << (bit & 63))) != 0
	}

	maxPosProduct := func() int {
		mask0 := make([][]uint64, limit+1)
		mask1 := make([][]uint64, limit+1)
		toAdd0 := make([][]uint64, limit+1)
		toAdd1 := make([][]uint64, limit+1)
		for i := 0; i <= limit; i++ {
			mask0[i] = make([]uint64, W)
			mask1[i] = make([]uint64, W)
			toAdd0[i] = make([]uint64, W)
			toAdd1[i] = make([]uint64, W)
		}

		isActive := make([]bool, limit+1)
		touched := make([]bool, limit+1)
		activeProducts := make([]int, 0, limit+1)
		touchedProducts := make([]int, 0, limit+1)

		for _, x := range nums {
			if x == 0 {
				continue
			}

			if x <= limit {
				if !touched[x] {
					touched[x] = true
					touchedProducts = append(touchedProducts, x)
					for j := 0; j < W; j++ {
						toAdd0[x][j] = 0
						toAdd1[x][j] = 0
					}
				}
				setBit(toAdd1[x], OFFSET+x)
			}

			for _, p := range activeProducts {
				np := p * x
				if np <= limit {
					if !touched[np] {
						touched[np] = true
						touchedProducts = append(touchedProducts, np)
						for j := 0; j < W; j++ {
							toAdd0[np][j] = 0
							toAdd1[np][j] = 0
						}
					}
					shiftLeftAndOr(mask0[p], x, toAdd1[np])
					shiftRightAndOr(mask1[p], x, toAdd0[np])
				}
			}

			for _, np := range touchedProducts {
				for j := 0; j < W; j++ {
					mask0[np][j] |= toAdd0[np][j]
					mask1[np][j] |= toAdd1[np][j]
				}
				touched[np] = false
				if !isActive[np] {
					isActive[np] = true
					activeProducts = append(activeProducts, np)
				}
			}
			touchedProducts = touchedProducts[:0]
		}

		targetBit := OFFSET + k
		for p := limit; p >= 1; p-- {
			if isActive[p] {
				if testBit(mask0[p], targetBit) || testBit(mask1[p], targetBit) {
					return p
				}
			}
		}
		return -1
	}

	canMakeZero := func() bool {
		noZero := [2][]uint64{make([]uint64, W), make([]uint64, W)}
		hasZero := [2][]uint64{make([]uint64, W), make([]uint64, W)}

		addNo0 := make([]uint64, W)
		addNo1 := make([]uint64, W)
		addHas0 := make([]uint64, W)
		addHas1 := make([]uint64, W)
		newHas0 := make([]uint64, W)
		newHas1 := make([]uint64, W)

		for _, x := range nums {
			if x == 0 {
				for i := 0; i < W; i++ {
					newHas0[i] = hasZero[0][i] | hasZero[1][i] | noZero[1][i]
					newHas1[i] = hasZero[1][i] | hasZero[0][i] | noZero[0][i]
				}
				setBit(newHas1, OFFSET)
				copy(hasZero[0], newHas0)
				copy(hasZero[1], newHas1)
			} else {
				for i := 0; i < W; i++ {
					addNo0[i] = 0
					addNo1[i] = 0
					addHas0[i] = 0
					addHas1[i] = 0
				}

				shiftRightAndOr(noZero[1], x, addNo0)
				shiftLeftAndOr(noZero[0], x, addNo1)
				setBit(addNo1, OFFSET+x)

				shiftRightAndOr(hasZero[1], x, addHas0)
				shiftLeftAndOr(hasZero[0], x, addHas1)

				for i := 0; i < W; i++ {
					noZero[0][i] |= addNo0[i]
					noZero[1][i] |= addNo1[i]
					hasZero[0][i] |= addHas0[i]
					hasZero[1][i] |= addHas1[i]
				}
			}
		}

		targetBit := OFFSET + k
		return testBit(hasZero[0], targetBit) || testBit(hasZero[1], targetBit)
	}

	posAns := maxPosProduct()
	if posAns != -1 {
		return posAns
	}

	if hasZero && canMakeZero() {
		return 0
	}

	return -1
}
