func sortArray(nums []int, pre []int, cost []int) int {
	n := len(nums)
	start, target := make([]byte, n), make([]byte, n)

	for i, x := range nums {
		start[i] = byte(x)
		target[i] = byte(i)
	}

	s, t := string(start), string(target)
	dist := map[string]int{s: 0}
	pq := &PriorityQueue{{0, s}}
	heap.Init(pq)

	for pq.Len() > 0 {
		cur := heap.Pop(pq).(Node)
		d, x := cur.d, cur.s

		if d > dist[x] {
			continue
		}
		if x == t {
			return d
		}

		for i, k := range pre {
			y := []byte(x)
			slices.Reverse(y[:k])
			ns := string(y)
			nd := d + cost[i]

			if old, ok := dist[ns]; !ok || nd < old {
				dist[ns] = nd
				heap.Push(pq, Node{nd, ns})
			}
		}
	}

	return -1
}

type Node struct {
	d int
	s string
}

type PriorityQueue []Node

func (h PriorityQueue) Len() int           { return len(h) }
func (h PriorityQueue) Less(i, j int) bool { return h[i].d < h[j].d }
func (h PriorityQueue) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *PriorityQueue) Push(x any)        { *h = append(*h, x.(Node)) }
func (h *PriorityQueue) Pop() any {
	old := *h
	x := old[len(old)-1]
	*h = old[:len(old)-1]
	return x
}
