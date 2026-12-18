---
comments: true
difficulty: Hard
rating: 2608
source: Weekly Contest 444 Q4
tags:
    - Array
    - Hash Table
    - Linked List
    - Doubly-Linked List
    - Ordered Set
    - Simulation
    - Heap (Priority Queue)
---

<!-- problem:start -->

# [3510. Minimum Pair Removal to Sort Array II](https://leetcode.com/problems/minimum-pair-removal-to-sort-array-ii)

[中文文档](/solution/3500-3599/3510.Minimum%20Pair%20Removal%20to%20Sort%20Array%20II/README.md)

## Description

<!-- description:start -->

<p>Given an array <code>nums</code>, you can perform the following operation any number of times:</p>

<ul>
	<li>Select the <strong>adjacent</strong> pair with the <strong>minimum</strong> sum in <code>nums</code>. If multiple such pairs exist, choose the leftmost one.</li>
	<li>Replace the pair with their sum.</li>
</ul>

<p>Return the <strong>minimum number of operations</strong> needed to make the array <strong>non-decreasing</strong>.</p>

<p>An array is said to be <strong>non-decreasing</strong> if each element is greater than or equal to its previous element (if it exists).</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [5,2,3,1]</span></p>

<p><strong>Output:</strong> <span class="example-io">2</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The pair <code>(3,1)</code> has the minimum sum of 4. After replacement, <code>nums = [5,2,4]</code>.</li>
	<li>The pair <code>(2,4)</code> has the minimum sum of 6. After replacement, <code>nums = [5,6]</code>.</li>
</ul>

<p>The array <code>nums</code> became non-decreasing in two operations.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,2,2]</span></p>

<p><strong>Output:</strong> <span class="example-io">0</span></p>

<p><strong>Explanation:</strong></p>

<p>The array <code>nums</code> is already sorted.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Sorted Set

<!-- thinking:start -->

> **Thinking**
>
> The $O(n^2)$ simulation of the previous problem fails at $n \le 10^5$. We still merge the adjacent pair with the smallest sum, but a full scan each time is too slow.
>
> A sorted set keyed by $(\textit{sum}, i)$ yields the minimum pair; another stores live indices so the left and right neighbors are $O(\log n)$. An $\textit{inv}$ counter tracks descending adjacent pairs and is updated only at the two or three affected places, stopping when $\textit{inv}=0$.

<!-- thinking:end -->

We define a sorted set $sl$ to store tuples $(s, i)$ of the sum of all adjacent element pairs and their left index, define another sorted set $\textit{idx}$ to store the indices of remaining elements in the current array, and use the variable $\textit{inv}$ to record the number of inversions in the current array. Initially, we traverse the array $\textit{nums}$, add tuples of the sum of all adjacent element pairs and their left index to the sorted set $sl$, and calculate the number of inversions $\textit{inv}$.

In each operation, we retrieve the element pair $(s, i)$ with the minimum sum from the sorted set $sl$. Then we can determine that the element pair corresponding to indices $i$ and $j$ (where $j$ is the next index after $i$ in the sorted set $\textit{idx}$) is the adjacent element pair with the minimum sum in the current array. If $\textit{nums}[i] > \textit{nums}[j]$, this element pair is an inversion, and after merging and replacing, the number of inversions $\textit{inv}$ decreases by one.

Next, we need to update the element pairs related to indices $i$ and $j$:

1. If index $i$ has a predecessor index $h$ in the sorted set $\textit{idx}$, we need to update the element pair $(h, i)$. If $\textit{nums}[h] > \textit{nums}[i]$, this element pair is an inversion, and after merging and replacing, the number of inversions $\textit{inv}$ decreases by one. Then, we remove the element pair $(h, i)$ from the sorted set $sl$ and add the new element pair $(h, s)$ to the sorted set $sl$. If $\textit{nums}[h] > s$, the new element pair is an inversion, and after merging and replacing, the number of inversions $\textit{inv}$ increases by one.

2. If index $j$ has a successor index $k$ in the sorted set $\textit{idx}$, we need to update the element pair $(j, k)$. If $\textit{nums}[j] > \textit{nums}[k]$, this element pair is an inversion, and after merging and replacing, the number of inversions $\textit{inv}$ decreases by one. Then, we remove the element pair $(j, k)$ from the sorted set $sl$ and add the new element pair $(s, k)$ to the sorted set $sl$. If $s > \textit{nums}[k]$, the new element pair is an inversion, and after merging and replacing, the number of inversions $\textit{inv}$ increases by one.

Next, we replace the element at index $i$ with $s$ and remove index $j$ from the sorted set $\textit{idx}$. We repeat the above process until the number of inversions $\textit{inv}$ becomes zero. Finally, the number of operations is the minimum number of operations required to make the array non-decreasing.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def minimumPairRemoval(self, nums: list[int]) -> int:
        n = len(nums)
        sl = SortedList()
        idx = SortedList(range(n))
        inv = 0
        for i in range(n - 1):
            sl.add((nums[i] + nums[i + 1], i))
            if nums[i] > nums[i + 1]:
                inv += 1
        ans = 0
        while inv:
            ans += 1
            s, i = sl.pop(0)
            pos = idx.index(i)
            j = idx[pos + 1]
            if nums[i] > nums[j]:
                inv -= 1
            if pos > 0:
                h = idx[pos - 1]
                if nums[h] > nums[i]:
                    inv -= 1
                sl.remove((nums[h] + nums[i], h))
                if nums[h] > s:
                    inv += 1
                sl.add((nums[h] + s, h))
            if pos + 2 < len(idx):
                k = idx[pos + 2]
                if nums[j] > nums[k]:
                    inv -= 1
                sl.remove((nums[j] + nums[k], j))
                if s > nums[k]:
                    inv += 1
                sl.add((s + nums[k], i))

            nums[i] = s
            idx.remove(j)
        return ans
```

#### Java

```java
class Solution {
    record Pair(long s, int i) implements Comparable<Pair> {
        @Override
        public int compareTo(Pair other) {
            int compareS = Long.compare(this.s, other.s);
            return compareS != 0 ? compareS : Integer.compare(this.i, other.i);
        }
    }

    public int minimumPairRemoval(int[] nums) {
        int n = nums.length;
        int inv = 0;
        TreeSet<Pair> sl = new TreeSet<>();
        for (int i = 0; i < n - 1; ++i) {
            if (nums[i] > nums[i + 1]) {
                ++inv;
            }
            sl.add(new Pair(nums[i] + nums[i + 1], i));
        }
        TreeSet<Integer> idx = new TreeSet<>();
        long[] arr = new long[n];
        for (int i = 0; i < n; ++i) {
            idx.add(i);
            arr[i] = nums[i];
        }

        int ans = 0;
        while (inv > 0) {
            ++ans;
            var p = sl.pollFirst();
            long s = p.s;
            int i = p.i;
            int j = idx.higher(i);
            if (arr[i] > arr[j]) {
                --inv;
            }
            Integer h = idx.lower(i);
            if (h != null) {
                if (arr[h] > arr[i]) {
                    --inv;
                }
                sl.remove(new Pair(arr[h] + arr[i], h));
                if (arr[h] > s) {
                    ++inv;
                }
                sl.add(new Pair(arr[h] + s, h));
            }
            Integer k = idx.higher(j);
            if (k != null) {
                if (arr[j] > arr[k]) {
                    --inv;
                }
                sl.remove(new Pair(arr[j] + arr[k], j));
                if (s > arr[k]) {
                    ++inv;
                }
                sl.add(new Pair(s + arr[k], i));
            }
            arr[i] = s;
            idx.remove(j);
        }
        return ans;
    }
}
```

#### C++

```cpp
class Solution {
public:
    int minimumPairRemoval(vector<int>& nums) {
        int n = nums.size();
        int inv = 0;

        set<pair<long long, int>> sl;
        set<int> idx;
        vector<long long> arr(nums.begin(), nums.end());

        for (int i = 0; i < n; ++i) idx.insert(i);

        for (int i = 0; i < n - 1; ++i) {
            if (nums[i] > nums[i + 1]) {
                ++inv;
            }
            sl.insert({(long long) nums[i] + nums[i + 1], i});
        }

        int ans = 0;
        while (inv > 0) {
            ++ans;

            auto it = sl.begin();
            long long s = it->first;
            int i = it->second;
            sl.erase(it);

            auto j_it = idx.upper_bound(i);
            int j = *j_it;

            if (arr[i] > arr[j]) {
                --inv;
            }

            auto i_it = idx.find(i);
            if (i_it != idx.begin()) {
                auto h_it = prev(i_it);
                int h = *h_it;

                if (arr[h] > arr[i]) {
                    --inv;
                }
                sl.erase({arr[h] + arr[i], h});

                if (arr[h] > s) {
                    ++inv;
                }
                sl.insert({arr[h] + s, h});
            }

            auto k_it = next(j_it);
            if (k_it != idx.end()) {
                int k = *k_it;

                if (arr[j] > arr[k]) {
                    --inv;
                }
                sl.erase({arr[j] + arr[k], j});

                if (s > arr[k]) {
                    ++inv;
                }
                sl.insert({s + arr[k], i});
            }

            arr[i] = s;
            idx.erase(j);
        }

        return ans;
    }
};
```

#### Go

```go
func minimumPairRemoval(nums []int) (ans int) {
	type pair struct{ s, i int }

	n := len(nums)
	inv := 0

	sl := redblacktree.NewWith[pair, struct{}](func(a, b pair) int { return cmp.Or(a.s-b.s, a.i-b.i) })
	idx := redblacktree.New[int, struct{}]()
	for i := 0; i < n; i++ {
		idx.Put(i, struct{}{})
	}

	for i := 0; i < n-1; i++ {
		if nums[i] > nums[i+1] {
			inv++
		}
		sl.Put(pair{nums[i] + nums[i+1], i}, struct{}{})
	}

	for inv > 0 {
		ans++

		it := sl.Iterator()
		it.First()
		p := it.Key()
		sl.Remove(p)

		s, i := p.s, p.i

		jNode, _ := idx.Ceiling(i + 1)
		j := jNode.Key

		if nums[i] > nums[j] {
			inv--
		}

		if hNode, ok := idx.Floor(i - 1); ok {
			h := hNode.Key

			if nums[h] > nums[i] {
				inv--
			}
			sl.Remove(pair{nums[h] + nums[i], h})

			if nums[h] > s {
				inv++
			}
			sl.Put(pair{nums[h] + s, h}, struct{}{})
		}

		if kNode, ok := idx.Ceiling(j + 1); ok {
			k := kNode.Key

			if nums[j] > nums[k] {
				inv--
			}
			sl.Remove(pair{nums[j] + nums[k], j})

			if s > nums[k] {
				inv++
			}
			sl.Put(pair{s + nums[k], i}, struct{}{})
		}

		nums[i] = s
		idx.Remove(j)
	}

	return
}
```

#### TypeScript

```ts
function minimumPairRemoval(nums: number[]): number {
    const n = nums.length;
    if (n <= 1) return 0;

    const a = nums.slice();

    const left = new Array<number>(n).fill(-1);
    const right = new Array<number>(n).fill(-1);

    for (let i = 0; i < n; i++) {
        left[i] = i - 1;
        right[i] = i + 1 < n ? i + 1 : -1;
    }

    class MinHeap {
        h: [number, number][];

        constructor() {
            this.h = [];
        }
        push(x: [number, number]) {
            const h = this.h;
            h.push(x);
            let i = h.length - 1;
            while (i > 0) {
                const p = (i - 1) >> 1;
                if (h[p][0] < h[i][0] || (h[p][0] === h[i][0] && h[p][1] <= h[i][1])) break;
                [h[p], h[i]] = [h[i], h[p]];
                i = p;
            }
        }
        pop(): [number, number] {
            const h = this.h;
            const res = h[0];
            const last = h.pop() as [number, number];
            if (h.length) {
                h[0] = last;
                let i = 0;
                while (true) {
                    let l = i * 2 + 1,
                        r = l + 1,
                        s = i;

                    if (
                        l < h.length &&
                        (h[l][0] < h[s][0] || (h[l][0] === h[s][0] && h[l][1] < h[s][1]))
                    )
                        s = l;
                    if (
                        r < h.length &&
                        (h[r][0] < h[s][0] || (h[r][0] === h[s][0] && h[r][1] < h[s][1]))
                    )
                        s = r;

                    if (s === i) break;
                    [h[s], h[i]] = [h[i], h[s]];
                    i = s;
                }
            }
            return res;
        }
        size(): number {
            return this.h.length;
        }
    }

    const heap = new MinHeap();
    for (let i = 0; i < n - 1; i++) {
        heap.push([a[i] + a[i + 1], i]);
    }

    let rest = 0;
    for (let i = 0; i < n - 1; i++) {
        if (a[i] > a[i + 1]) rest++;
    }

    let ans = 0;

    while (rest > 0) {
        const [v, i] = heap.pop();
        const r = right[i];

        if (r === -1) continue;
        if (left[r] !== i) continue;
        if (a[i] + a[r] !== v) continue;

        const li = left[i];
        const rr = right[r];

        if (li !== -1 && a[li] > a[i]) rest--;
        if (a[i] > a[r]) rest--;
        if (rr !== -1 && a[r] > a[rr]) rest--;

        a[i] = v;

        right[i] = rr;
        if (rr !== -1) left[rr] = i;
        left[r] = right[r] = -1;

        if (li !== -1 && a[li] > a[i]) rest++;
        if (rr !== -1 && a[i] > a[rr]) rest++;

        if (li !== -1) heap.push([a[li] + a[i], li]);
        if (rr !== -1) heap.push([a[i] + a[rr], i]);
        ans++;
    }

    return ans;
}
```

#### JavaScript

```js
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumPairRemoval = function (nums) {
    const n = nums.length;
    if (n <= 1) return 0;

    const a = nums.slice();

    const left = new Array(n).fill(-1);
    const right = new Array(n).fill(-1);

    for (let i = 0; i < n; i++) {
        left[i] = i - 1;
        right[i] = i + 1 < n ? i + 1 : -1;
    }

    class MinHeap {
        constructor() {
            this.h = [];
        }
        push(x) {
            const h = this.h;
            h.push(x);
            let i = h.length - 1;
            while (i > 0) {
                const p = (i - 1) >> 1;
                if (h[p][0] < h[i][0] || (h[p][0] === h[i][0] && h[p][1] <= h[i][1])) break;
                [h[p], h[i]] = [h[i], h[p]];
                i = p;
            }
        }
        pop() {
            const h = this.h;
            const res = h[0];
            const last = h.pop();
            if (h.length) {
                h[0] = last;
                let i = 0;
                while (true) {
                    let l = i * 2 + 1,
                        r = l + 1,
                        s = i;

                    if (
                        l < h.length &&
                        (h[l][0] < h[s][0] || (h[l][0] === h[s][0] && h[l][1] < h[s][1]))
                    )
                        s = l;
                    if (
                        r < h.length &&
                        (h[r][0] < h[s][0] || (h[r][0] === h[s][0] && h[r][1] < h[s][1]))
                    )
                        s = r;

                    if (s === i) break;
                    [h[s], h[i]] = [h[i], h[s]];
                    i = s;
                }
            }
            return res;
        }
        size() {
            return this.h.length;
        }
    }

    const heap = new MinHeap();
    for (let i = 0; i < n - 1; i++) {
        heap.push([a[i] + a[i + 1], i]);
    }

    let rest = 0;
    for (let i = 0; i < n - 1; i++) {
        if (a[i] > a[i + 1]) rest++;
    }

    let ans = 0;

    while (rest > 0) {
        const [v, i] = heap.pop();
        const r = right[i];

        if (r === -1) continue;
        if (left[r] !== i) continue;
        if (a[i] + a[r] !== v) continue;

        const li = left[i];
        const rr = right[r];

        if (li !== -1 && a[li] > a[i]) rest--;
        if (a[i] > a[r]) rest--;
        if (rr !== -1 && a[r] > a[rr]) rest--;

        a[i] = v;

        right[i] = rr;
        if (rr !== -1) left[rr] = i;
        left[r] = right[r] = -1;

        if (li !== -1 && a[li] > a[i]) rest++;
        if (rr !== -1 && a[i] > a[rr]) rest++;

        if (li !== -1) heap.push([a[li] + a[i], li]);
        if (rr !== -1) heap.push([a[i] + a[rr], i]);
        ans++;
    }

    return ans;
};
```

#### C#

```cs
public class Node
{
    public long Value;
    public int OriginalIndex;
    public Node Previous;
    public Node Next;

    public Node(long value, int originalIndex)
    {
        this.Value = value;
        this.OriginalIndex = originalIndex;
    }
}

public class Item : IComparable<Item>
{
    public Node FirstNode;
    public Node SecondNode;
    public long PairSum;

    public Item(Node firstNode, Node secondNode, long pairSum)
    {
        this.FirstNode = firstNode;
        this.SecondNode = secondNode;
        this.PairSum = pairSum;
    }

    public int CompareTo(Item other)
    {
        if (PairSum == other.PairSum)
        {
            return FirstNode.OriginalIndex.CompareTo(other.FirstNode.OriginalIndex);
        }
        return PairSum.CompareTo(other.PairSum);
    }
}

public class Solution
{
    public int MinimumPairRemoval(int[] InputNumbers)
    {
        var PriorityQueue = new PriorityQueue<Item, Item>();
        bool[] IsMerged = new bool[InputNumbers.Length];
        int InversionCount = 0;
        int OperationCount = 0;

        List<Node> NodeList = new List<Node>();
        NodeList.Add(new Node(InputNumbers[0], 0));

        for (int Index = 1; Index < InputNumbers.Length; Index++)
        {
            NodeList.Add(new Node(InputNumbers[Index], Index));

            NodeList[Index - 1].Next = NodeList[Index];
            NodeList[Index].Previous = NodeList[Index - 1];

            var NewItem = new Item(NodeList[Index - 1], NodeList[Index], NodeList[Index - 1].Value + NodeList[Index].Value);
            PriorityQueue.Enqueue(NewItem, NewItem);

            if (InputNumbers[Index - 1] > InputNumbers[Index])
            {
                InversionCount++;
            }
        }

        while (InversionCount > 0)
        {
            if (PriorityQueue.Count == 0)
            {
                break;
            }

            var CurrentItem = PriorityQueue.Dequeue();
            Node First = CurrentItem.FirstNode;
            Node Second = CurrentItem.SecondNode;
            long CurrentSum = CurrentItem.PairSum;

            if (IsMerged[First.OriginalIndex] || IsMerged[Second.OriginalIndex] || First.Value + Second.Value != CurrentSum)
            {
                continue;
            }

            OperationCount++;

            if (First.Value > Second.Value)
            {
                InversionCount--;
            }

            Node PreviousNode = First.Previous;
            Node NextNode = Second.Next;

            First.Next = NextNode;
            if (NextNode != null)
            {
                NextNode.Previous = First;
            }

            if (PreviousNode != null)
            {
                bool WasInverted = PreviousNode.Value > First.Value;
                bool IsInverted = PreviousNode.Value > CurrentSum;

                if (WasInverted && !IsInverted)
                {
                    InversionCount--;
                }
                else if (!WasInverted && IsInverted)
                {
                    InversionCount++;
                }

                var LeftItem = new Item(PreviousNode, First, PreviousNode.Value + CurrentSum);
                PriorityQueue.Enqueue(LeftItem, LeftItem);
            }

            if (NextNode != null)
            {
                bool WasInverted = Second.Value > NextNode.Value;
                bool IsInverted = CurrentSum > NextNode.Value;

                if (WasInverted && !IsInverted)
                {
                    InversionCount--;
                }
                else if (!WasInverted && IsInverted)
                {
                    InversionCount++;
                }

                var RightItem = new Item(First, NextNode, CurrentSum + NextNode.Value);
                PriorityQueue.Enqueue(RightItem, RightItem);
            }

            First.Value = CurrentSum;
            IsMerged[Second.OriginalIndex] = true;
        }

        return OperationCount;
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
