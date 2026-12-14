---
comments: true
difficulty: 困难
rating: 2103
source: 第 531 场周赛 Q4
---

<!-- problem:start -->

# [4137. 通过反转前缀对数组排序 II](https://leetcode.cn/problems/sort-array-using-prefix-reversals-ii)

[English Version](/solution/4100-4199/4137.Sort%20Array%20Using%20Prefix%20Reversals%20II/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>，其中 <code>nums</code> 是区间 <code>[0, n - 1]</code> 内所有整数的一个 <strong>排列</strong>。</p>

<p>另给你两个长度相同的整数数组 <code>pre</code> 和 <code>cost</code>。</p>

<p>每次操作，选择一个下标 <code>i</code>，反转 <code>nums</code> 的前 <code>pre[i]</code> 个元素，代价为 <code>cost[i]</code>。你可以执行任意次操作。</p>

<p>例如，反转 <code>[3, 0, 2, 1]</code> 的前 3 个元素，得到 <code>[2, 0, 3, 1]</code>。</p>

<p>返回将数组按 <strong>升序</strong> 排列所需的 <strong>最小总代价</strong>。如果 <strong>无法</strong> 对数组完成排序，则返回 -1。</p>

<p>数组的 <strong>前缀</strong> 由其前 <code>x</code> 个元素组成，其中 <code>1 &lt;= x &lt;= n</code>。</p>

<p><strong>排列</strong> 是将一个数组的所有元素重新排列后得到的序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,2,0,1], pre = [2,3,4], cost = [2,3,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>反转前 <code>pre[2] = 4</code> 个元素，代价为 <code>cost[2] = 7</code>，得到 <code>nums = [1, 0, 2, 3]</code>。</li>
	<li>反转前 <code>pre[0] = 2</code> 个元素，代价为 <code>cost[0] = 2</code>，得到 <code>nums = [0, 1, 2, 3]</code>。</li>
	<li>总代价为 <code>7 + 2 = 9</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,1,0], pre = [2,1], cost = [5,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>使用给定的前缀长度无法完成排序，因此答案为 -1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,1,3,2], pre = [2,3,4], cost = [1,1,9]</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>反转前 <code>pre[1] = 3</code> 个元素，代价为 <code>cost[1] = 1</code>，得到 <code>nums = [3, 1, 0, 2]</code>。</li>
	<li>反转前 <code>pre[2] = 4</code> 个元素，代价为 <code>cost[2] = 9</code>，得到 <code>nums = [2, 0, 1, 3]</code>。</li>
	<li>反转前 <code>pre[1] = 3</code> 个元素，代价为 <code>cost[1] = 1</code>，得到 <code>nums = [1, 0, 2, 3]</code>。</li>
	<li>反转前 <code>pre[0] = 2</code> 个元素，代价为 <code>cost[0] = 1</code>，得到 <code>nums = [0, 1, 2, 3]</code>。</li>
	<li>总代价为 <code>1 + 9 + 1 + 1 = 12</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 8</code></li>
	<li><code>0 &lt;= nums[i] &lt;= n - 1</code></li>
	<li><code>1 &lt;= pre.length == cost.length &lt;= n</code></li>
	<li><code>1 &lt;= pre[i] &lt;= n</code></li>
	<li><code>1 &lt;= cost[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>nums</code> 是从 0 到 <code>n - 1</code> 的所有整数的一个排列。</li>
	<li><code>pre</code> 中的整数 <strong>互不相同</strong>。</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：最短路

<!-- thinking:start -->

> **思考**
>
> $n$ 不超过 $8$，全部排列只有 $n!$ 种，至多 $40320$ 个状态。操作序列本身可以很长，按操作次数枚举无法通过。
>
> 每次反转的代价不同。只判断能不能排好序不够，要算的是最小总代价。
>
> 把当前排列当作图上的点。选择下标 $i$，反转前 $\textit{pre}[i]$ 个元素，就连出一条权为 $\textit{cost}[i]$ 的边。起点是 $\textit{nums}$，终点是 $0,1,\ldots,n-1$。
>
> 边权为正，用 Dijkstra。堆里允许同一个排列出现多次，弹出时若代价已经大于记录的最短距离就丢弃。第一次弹出终点时，这个代价就是答案。队列走空仍未到达则返回 $-1$。

<!-- thinking:end -->

排列共有 $n!$ 个。用小根堆做 Dijkstra，堆里保存当前代价和对应排列，距离表记录每个排列的最小代价。

起点代价为 $0$。每次取出代价最小的排列。若该代价大于已经记录的最短距离，跳过。若排列等于 $0,1,\ldots,n-1$，返回这个代价。否则对每个操作 $i$，反转前 $\textit{pre}[i]$ 个元素，新代价等于当前代价加上 $\textit{cost}[i]$。新代价更小时才更新距离并入堆。

全部状态处理完仍未到达目标，返回 $-1$。

时间复杂度 $O(n!\cdot m\log(n!))$，空间复杂度 $O(n\cdot n!)$。其中 $n$ 是排列长度， $m$ 是 $\textit{pre}$ 的长度。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def sortArray(self, nums: list[int], pre: list[int], cost: list[int]) -> int:
        start = tuple(nums)
        target = tuple(range(len(nums)))
        dist = {start: 0}
        pq = [(0, start)]

        while pq:
            d, x = heappop(pq)
            if d > dist[x]:
                continue
            if x == target:
                return d

            for k, w in zip(pre, cost):
                y = x[:k][::-1] + x[k:]
                nd = d + w
                if nd < dist.get(y, inf):
                    dist[y] = nd
                    heappush(pq, (nd, y))

        return -1
```

#### Java

```java
class Solution {
    record Node(int d, String s) {}

    public int sortArray(int[] nums, int[] pre, int[] cost) {
        int n = nums.length;
        String start = Arrays.toString(nums);
        String target = Arrays.toString(IntStream.range(0, n).toArray());

        Map<String, Integer> dist = new HashMap<>();
        dist.put(start, 0);
        PriorityQueue<Node> pq = new PriorityQueue<>(Comparator.comparingInt(Node::d));
        pq.offer(new Node(0, start));

        while (!pq.isEmpty()) {
            var cur = pq.poll();
            var d = cur.d();
            var x = cur.s();

            if (d > dist.get(x)) {
                continue;
            }
            if (x.equals(target)) {
                return d;
            }

            int[] a = Arrays.stream(x.substring(1, x.length() - 1).split(", "))
                .mapToInt(Integer::parseInt).toArray();

            for (int i = 0; i < pre.length; i++) {
                int k = pre[i];
                int[] b = a.clone();
                for (int l = 0, r = k - 1; l < r; l++, r--) {
                    int t = b[l];
                    b[l] = b[r];
                    b[r] = t;
                }

                String y = Arrays.toString(b);
                int nd = d + cost[i];

                if (nd < dist.getOrDefault(y, Integer.MAX_VALUE)) {
                    dist.put(y, nd);
                    pq.offer(new Node(nd, y));
                }
            }
        }

        return -1;
    }
}
```

#### C++

```cpp
class Solution {
public:
    int sortArray(vector<int>& nums, vector<int>& pre, vector<int>& cost) {
        using State = vector<int>;
        using Node = pair<int, State>;

        int n = nums.size();
        State target(n);
        iota(target.begin(), target.end(), 0);

        map<State, int> dist;
        dist[nums] = 0;

        priority_queue<Node, vector<Node>, greater<>> pq;
        pq.emplace(0, nums);

        while (!pq.empty()) {
            auto [d, x] = pq.top();
            pq.pop();

            if (d > dist[x]) {
                continue;
            }
            if (x == target) {
                return d;
            }

            for (int i = 0; i < pre.size(); i++) {
                auto y = x;
                ranges::reverse(y.begin(), y.begin() + pre[i]);
                int nd = d + cost[i];

                if (!dist.contains(y) || nd < dist[y]) {
                    dist[y] = nd;
                    pq.emplace(nd, y);
                }
            }
        }

        return -1;
    }
};
```

#### Go

```go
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
```

#### TypeScript

```ts
function sortArray(nums: number[], pre: number[], cost: number[]): number {
    const n = nums.length;
    const start = nums.join(',');
    const target = Array.from({ length: n }, (_, i) => i).join(',');

    const dist = new Map([[start, 0]]);
    const pq = new PriorityQueue<[number, string]>((a, b) => a[0] - b[0]);
    pq.enqueue([0, start]);

    while (!pq.isEmpty()) {
        const [d, x] = pq.dequeue();

        if (d > dist.get(x)!) {
            continue;
        }
        if (x === target) {
            return d;
        }

        const a = x.split(',').map(Number);

        for (const [i, k] of pre.entries()) {
            const y = [...a.slice(0, k).reverse(), ...a.slice(k)].join(',');
            const nd = d + cost[i];

            if (nd < (dist.get(y) ?? Infinity)) {
                dist.set(y, nd);
                pq.enqueue([nd, y]);
            }
        }
    }

    return -1;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
