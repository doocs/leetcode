func canRemoveAll(types []int, colors []int, groupSize []int) bool {
	n := len(types)
	type element struct {
		t, c, cnt int
	}
	st := make([]element, n)
	top := -1

	for i := 0; i < n; i++ {
		t := types[i]
		if groupSize[t] == 1 {
			continue
		}
		c := colors[i]

		if top >= 0 && st[top].t == t && st[top].c == c {
			st[top].cnt++
			if st[top].cnt == groupSize[t] {
				top--
			}
		} else {
			top++
			st[top] = element{t: t, c: c, cnt: 1}
		}
	}

	return top == -1
}
