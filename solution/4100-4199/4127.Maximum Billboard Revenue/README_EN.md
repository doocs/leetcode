---
comments: true
difficulty: Medium
rating: 1848
source: Weekly Contest 530 Q3
---

<!-- problem:start -->

# [4127. Maximum Billboard Revenue](https://leetcode.com/problems/maximum-billboard-revenue)

[中文文档](/solution/4100-4199/4127.Maximum%20Billboard%20Revenue/README.md)

## Description

<!-- description:start -->

<p>You are given a <strong><span data-keyword="strictly-increasing-array">strictly increasing</span></strong> integer array <code>positions</code>, where <code>positions[i]</code> is the location of city <code>i</code> on a straight line, and an integer array <code>revenue</code>, where <code>revenue[i]</code> is the revenue from a normal billboard at city <code>i</code>.</p>

<p>You are also given two integers <code>gap</code> and <code>boost</code>.</p>

<p>You may build <strong>at most</strong> one billboard per city. Any two billboards must be <strong>at least</strong> <code>gap</code> apart, where the distance between cities <code>i</code> and <code>j</code> is <code>abs(positions[i] - positions[j])</code>.</p>
<p>You may make <strong>at most</strong> one of the built billboards <strong>digital</strong>. A digital billboard at city <code>i</code> earns <code>boost * revenue[i]</code> instead of <code>revenue[i]</code>, but must be <strong>at least</strong> <code>2 * gap</code> from every other billboard.</p>

<p>Return the <strong>maximum</strong> total revenue.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">positions = [1,5,9], revenue = [2,3,4], gap = 4, boost = 2</span></p>

<p><strong>Output:</strong> <span class="example-io">10</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Build a digital billboard at <code>positions[2] = 9</code>, earning <code>boost * revenue[2] = 2 * 4 = 8</code>.</li>
	<li>Every other billboard must be at least <code>2 * gap = 8</code> away from it:
	<ul>
		<li><code>positions[2] - positions[1] = 9 - 5 = 4</code>, which is less than 8, so this city is not used.</li>
		<li><code>positions[2] - positions[0] = 9 - 1 = 8</code>, which is allowed.</li>
	</ul>
	</li>
	<li>Build a normal billboard at <code>positions[0] = 1</code>, earning <code>revenue[0] = 2</code>.</li>
	<li>Total is <code>8 + 2 = 10</code>.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">positions = [1,3,5], revenue = [2,6,3], gap = 2, boost = 2</span></p>

<p><strong>Output:</strong> <span class="example-io">12</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Build a digital billboard at <code>positions[1] = 3</code>, earning <code>boost * revenue[1] = 2 * 6 = 12</code>.</li>
	<li>Every other billboard must be at least <code>2 * gap = 4</code> away from it:
	<ul>
		<li><code>positions[1] - positions[0] = 3 - 1 = 2</code>, which is less than 4, so this city is not used.</li>
		<li><code>positions[2] - positions[1] = 5 - 3 = 2</code>, which is less than 4, so this city is not used.</li>
	</ul>
	</li>
	<li>Total is 12, from this single billboard.</li>
</ul>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">positions = [1,3,5], revenue = [2,3,2], gap = 2, boost = 2</span></p>

<p><strong>Output:</strong> <span class="example-io">7</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Build normal billboards at all three cities, which is allowed since no digital billboard is required:
	<ul>
		<li><code>positions[1] - positions[0] = 3 - 1 = 2</code>, which is at least <code>gap = 2</code>.</li>
		<li><code>positions[2] - positions[1] = 5 - 3 = 2</code>, which is at least <code>gap = 2</code>.</li>
	</ul>
	</li>
	<li>Total is <code>2 + 3 + 2 = 7</code>.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= positions.length == revenue.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= positions[i], revenue[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= gap, boost &lt;= 10<sup>5</sup></code></li>
	<li><code>positions</code> is sorted in strictly increasing order</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Dynamic Programming + Binary Search

<!-- thinking:start -->

> **Thinking**
>
> $n$ reaches $10^5$. Scanning backward from every city for the previous legal billboard, then trying every city as the digital one, is $O(n^2)$ and too slow.
>
> Each scan only looks for the first index whose distance crosses the threshold. $\textit{positions}$ is strictly increasing, so binary search returns that index.
>
> With only normal billboards, a plan that takes city $i$ depends only on the best plan outside the threshold. Once a digital billboard is fixed at $i$, the two sides beyond its exclusion zones are disjoint, and they are at least $4 \times \textit{gap}$ apart, so the ordinary gap already holds between them.
>
> A prefix transition reads an earlier prefix, and a suffix transition reads a later suffix, so $\textit{left}$ is filled from left to right and $\textit{right}$ from right to left. The digital billboard reads those two results, and that enumeration comes after both arrays are finished.

<!-- thinking:end -->

Consider normal billboards first. Any two of them are at least $\textit{gap}$ apart. Let $\textit{left}[i+1]$ be the best revenue on cities $0..i$, and let $\textit{right}[i]$ be the best revenue on cities $i..n-1$. An empty range contributes $0$.

Walk city $i$ from left to right. Skipping it keeps $\textit{left}[i]$. Taking it requires every billboard on the left to lie at a position no greater than $\textit{positions}[i]-\textit{gap}$. The coordinates are integers, so the usable cities are those whose positions are strictly less than $\textit{positions}[i]-\textit{gap}+1$. Binary search finds the first index $k$ that is at least this value. The corresponding prefix is $0..k-1$, and its best revenue is $\textit{left}[k]$. Therefore $\textit{left}[i+1]=\max(\textit{left}[i],\textit{left}[k]+\textit{revenue}[i])$.

The right-to-left pass is symmetric. Taking city $i$ continues from the first index $k$ whose position is at least $\textit{positions}[i]+\textit{gap}$, which gives $\textit{right}[i]=\max(\textit{right}[i+1],\textit{revenue}[i]+\textit{right}[k])$.

With no digital billboard, the answer is $\textit{left}[n]$.

If city $i$ is digital, it contributes $\textit{boost}\times\textit{revenue}[i]$, and every other billboard must be at least $2 \times \textit{gap}$ away. On the left, the usable cities have positions no greater than $\textit{positions}[i]-2 \times \textit{gap}$. Binary search produces index $l$, and that piece contributes $\textit{left}[l]$. On the right, the usable cities start at the first index $r$ whose position is at least $\textit{positions}[i]+2 \times \textit{gap}$, contributing $\textit{right}[r]$. The two pieces are at least $4 \times \textit{gap}$ apart, so the ordinary gap holds between them. Each $i$ updates the answer with $\textit{left}[l]+\textit{boost}\times\textit{revenue}[i]+\textit{right}[r]$.

The time complexity is $O(n\log n)$, and the space complexity is $O(n)$, where $n$ is the number of cities.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def maxRevenue(
        self, positions: list[int], revenue: list[int], gap: int, boost: int
    ) -> int:
        n = len(positions)
        left = [0] * (n + 1)
        right = [0] * (n + 1)

        for i, pos in enumerate(positions):
            k = bisect_left(positions, pos - gap + 1)
            left[i + 1] = max(left[i], left[k] + revenue[i])

        for i in range(n - 1, -1, -1):
            k = bisect_left(positions, positions[i] + gap)
            right[i] = max(right[i + 1], revenue[i] + right[k])

        ans = left[n]
        for i, pos in enumerate(positions):
            l = bisect_left(positions, pos - gap * 2 + 1)
            r = bisect_left(positions, pos + gap * 2)
            ans = max(ans, left[l] + boost * revenue[i] + right[r])

        return ans
```

#### Java

```java
class Solution {
    public long maxRevenue(int[] positions, int[] revenue, int gap, int boost) {
        int n = positions.length;
        long[] left = new long[n + 1];
        long[] right = new long[n + 1];

        for (int i = 0; i < n; i++) {
            int k = lowerBound(positions, positions[i] - gap + 1);
            left[i + 1] = Math.max(left[i], left[k] + revenue[i]);
        }

        for (int i = n - 1; i >= 0; i--) {
            int k = lowerBound(positions, positions[i] + gap);
            right[i] = Math.max(right[i + 1], revenue[i] + right[k]);
        }

        long ans = left[n];
        for (int i = 0; i < n; i++) {
            int l = lowerBound(positions, positions[i] - gap * 2 + 1);
            int r = lowerBound(positions, positions[i] + gap * 2);
            ans = Math.max(ans, left[l] + (long) boost * revenue[i] + right[r]);
        }
        return ans;
    }

    private int lowerBound(int[] nums, int target) {
        int l = 0, r = nums.length;
        while (l < r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] < target) {
                l = mid + 1;
            } else {
                r = mid;
            }
        }
        return l;
    }
}
```

#### C++

```cpp
class Solution {
public:
    long long maxRevenue(vector<int>& positions, vector<int>& revenue, int gap, int boost) {
        int n = positions.size();
        vector<long long> left(n + 1), right(n + 1);

        for (int i = 0; i < n; i++) {
            int k = lower_bound(positions.begin(), positions.end(), positions[i] - gap + 1) - positions.begin();
            left[i + 1] = max(left[i], left[k] + revenue[i]);
        }

        for (int i = n - 1; i >= 0; i--) {
            int k = lower_bound(positions.begin(), positions.end(), positions[i] + gap) - positions.begin();
            right[i] = max(right[i + 1], revenue[i] + right[k]);
        }

        long long ans = left[n];
        for (int i = 0; i < n; i++) {
            int l = lower_bound(positions.begin(), positions.end(), positions[i] - gap * 2 + 1) - positions.begin();
            int r = lower_bound(positions.begin(), positions.end(), positions[i] + gap * 2) - positions.begin();
            ans = max(ans, left[l] + (long long) boost * revenue[i] + right[r]);
        }
        return ans;
    }
};
```

#### Go

```go
func maxRevenue(positions []int, revenue []int, gap int, boost int) int64 {
	n := len(positions)
	left := make([]int64, n+1)
	right := make([]int64, n+1)

	for i, pos := range positions {
		k := sort.SearchInts(positions, pos-gap+1)
		left[i+1] = max(left[i], left[k]+int64(revenue[i]))
	}

	for i := n - 1; i >= 0; i-- {
		k := sort.SearchInts(positions, positions[i]+gap)
		right[i] = max(right[i+1], int64(revenue[i])+right[k])
	}

	ans := left[n]
	for i, pos := range positions {
		l := sort.SearchInts(positions, pos-gap*2+1)
		r := sort.SearchInts(positions, pos+gap*2)
		ans = max(ans, left[l]+int64(boost)*int64(revenue[i])+right[r])
	}
	return ans
}
```

#### TypeScript

```ts
function maxRevenue(positions: number[], revenue: number[], gap: number, boost: number): number {
    const n = positions.length;
    const left = new Array(n + 1).fill(0);
    const right = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        const k = _.sortedIndex(positions, positions[i] - gap + 1);
        left[i + 1] = Math.max(left[i], left[k] + revenue[i]);
    }

    for (let i = n - 1; i >= 0; i--) {
        const k = _.sortedIndex(positions, positions[i] + gap);
        right[i] = Math.max(right[i + 1], revenue[i] + right[k]);
    }

    let ans = left[n];
    for (let i = 0; i < n; i++) {
        const l = _.sortedIndex(positions, positions[i] - gap * 2 + 1);
        const r = _.sortedIndex(positions, positions[i] + gap * 2);
        ans = Math.max(ans, left[l] + boost * revenue[i] + right[r]);
    }

    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
