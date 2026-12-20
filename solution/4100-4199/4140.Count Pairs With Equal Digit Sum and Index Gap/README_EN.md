---
comments: true
difficulty: Medium
rating: 1506
source: Weekly Contest 532 Q2
---

<!-- problem:start -->

# [4140. Count Pairs With Equal Digit Sum and Index Gap](https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap)

[中文文档](/solution/4100-4199/4140.Count%20Pairs%20With%20Equal%20Digit%20Sum%20and%20Index%20Gap/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>nums</code> of length <code>n</code> and an integer <code>d</code>.</p>

<p>A pair of indices <code>(i, j)</code> is <strong>valid</strong> if:</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt;&nbsp;n</code></li>
	<li><code>j - i &gt;= d</code></li>
	<li>The sum of digits of <code>nums[i]</code> equals the sum of digits of <code>nums[j]</code>.</li>
</ul>

<p>Return the <strong>number</strong> of valid pairs.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [12,21,30,3], d = 1</span></p>

<p><strong>Output:</strong> <span class="example-io">6</span></p>

<p><strong>Explanation:</strong></p>

<p>The digit sums of the elements in <code>nums</code> are <code>[3, 3, 3, 3]</code>.</p>

<p>A pair of indices <code>(i, j)</code> is valid if both elements have the same digit sum and <code>j - i &gt;= 1</code>.</p>

<p>The valid pairs are:</p>

<ul>
	<li>For <code>i = 0</code>: <code>(0, 1)</code>, <code>(0, 2)</code>, <code>(0, 3)</code></li>
	<li>For <code>i = 1</code>: <code>(1, 2)</code>, <code>(1, 3)</code></li>
	<li>For <code>i = 2</code>: <code>(2, 3)</code></li>
</ul>

<p>Therefore, the answer is 6.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [13,23,5,31], d = 2</span></p>

<p><strong>Output:</strong> <span class="example-io">1</span></p>

<p><strong>Explanation:</strong></p>

<p>The digit sums of the elements in <code>nums</code> are <code>[4, 5, 5, 4]</code>.</p>

<p>A pair of indices <code>(i, j)</code> is valid if both elements have the same digit sum and <code>j - i &gt;= 2</code>.</p>

<p>The only valid pair is <code>(0, 3)</code>. Therefore, the answer is 1.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [5], d = 1</span></p>

<p><strong>Output:</strong> <span class="example-io">0</span></p>

<p><strong>Explanation:</strong></p>

<p>Since the array contains only one element, no pair of indices <code>(i, j)</code> can satisfy <code>0 &lt;= i &lt; j &lt; n</code>.</p>

<p>Therefore, the answer is 0.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= d &lt;= n</code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Hash Table + Binary Search

<!-- thinking:start -->

> **Thinking**
>
> $n$ reaches $10^5$, so checking every pair does not fit. A valid pair only needs equal digit sums and a right index at least $d$ past the left index.
>
> The digit sum of a value up to $10^9$ is at most $81$. After grouping by digit sum, a left-to-right scan keeps each group's indices in increasing order.
>
> When the right endpoint $i$ is scanned, every index already in its group is smaller than $i$. Those that are at most $i-d$ have a gap of at least $d$, which means they are strictly less than $i-d+1$.
>
> Binary search finds the first position that is not smaller than $i-d+1$. The number of indices to its left is the number of new pairs ending at $i$. Append $i$ only after the count.

<!-- thinking:end -->

Scan from left to right. Compute the digit sum $y$ of $\textit{nums}[i]$, and take the list of indices with digit sum $y$ from the hash table. The list increases in insertion order.

Binary search for the first position that is at least $i-d+1$. Every index to the left of that position is at most $i-d$, so its gap from $i$ is at least $d$. Add that count to the answer. The current index $i$ itself is not smaller than $i-d+1$, so it is not counted. Then append $i$ to the end of the list.

The time complexity is $O(n\log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def countPairs(self, nums: list[int], d: int) -> int:
        ans = 0
        g = defaultdict(list)
        for i, x in enumerate(nums):
            y = 0
            while x:
                y += x % 10
                x //= 10
            g[y].append(i)
            j = bisect_left(g[y], i - d + 1)
            ans += j
        return ans
```

#### Java

```java
class Solution {
    public long countPairs(int[] nums, int d) {
        long ans = 0;
        Map<Integer, List<Integer>> g = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int x = nums[i];
            int y = 0;
            while (x > 0) {
                y += x % 10;
                x /= 10;
            }
            List<Integer> list = g.computeIfAbsent(y, k -> new ArrayList<>());
            list.add(i);
            int j = Collections.binarySearch(list, i - d + 1);
            if (j < 0) {
                j = -j - 1;
            }
            ans += j;
        }
        return ans;
    }
}
```

#### C++

```cpp
class Solution {
public:
    long long countPairs(vector<int>& nums, int d) {
        long long ans = 0;
        unordered_map<int, vector<int>> g;
        for (int i = 0; i < (int)nums.size(); i++) {
            int x = nums[i];
            int y = 0;
            while (x > 0) {
                y += x % 10;
                x /= 10;
            }
            auto& list = g[y];
            list.push_back(i);
            int j = lower_bound(list.begin(), list.end(), i - d + 1) - list.begin();
            ans += j;
        }
        return ans;
    }
};
```

#### Go

```go
func countPairs(nums []int, d int) int64 {
	var ans int64 = 0
	g := make(map[int][]int)
	for i, x := range nums {
		y := 0
		for x > 0 {
			y += x % 10
			x /= 10
		}
		g[y] = append(g[y], i)
		list := g[y]
		j := sort.SearchInts(list, i-d+1)
		ans += int64(j)
	}
	return ans
}
```

#### TypeScript

```ts
function countPairs(nums: number[], d: number): number {
    let ans = 0;
    const g = new Map<number, number[]>();
    for (let i = 0; i < nums.length; i++) {
        let x = nums[i];
        let y = 0;
        while (x > 0) {
            y += x % 10;
            x = Math.floor(x / 10);
        }
        let list = g.get(y);
        if (!list) {
            list = [];
            g.set(y, list);
        }
        list.push(i);
        const j = _.sortedIndex(list, i - d + 1);
        ans += j;
    }
    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
