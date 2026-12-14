---
comments: true
difficulty: 困难
rating: 2118
source: 第 197 场双周赛 Q4
---

<!-- problem:start -->

# [4133. 最长镜像子序列](https://leetcode.cn/problems/longest-mirror-subsequence)

[English Version](/solution/4100-4199/4133.Longest%20Mirror%20Subsequence/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果一个&nbsp;<strong>非空</strong><strong>子序列&nbsp;</strong>的&nbsp;<strong>前半部分&nbsp;</strong>之和等于其&nbsp;<strong>后半部分&nbsp;</strong>之和，则称其为&nbsp;<strong>镜像子序列&nbsp;</strong>。</p>

<p>对于长度为&nbsp;<strong>奇数&nbsp;</strong>的子序列，在比较两部分之和时忽略 <strong>正中间&nbsp;</strong>的元素。特别地，长度为 1 的子序列始终是镜像子序列。</p>

<p>返回一个整数，表示 <code>nums</code> 中&nbsp;<strong>最长镜像子序列&nbsp;</strong>的<strong>长度</strong>。</p>

<p><strong>子序列&nbsp;</strong>是指从另一个数组中删除一些或不删除元素，且不改变剩余元素顺序所得到的新数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [4,-5,9,2,3,-4]</span></p>

<p><strong>输出:</strong> <span class="example-io">5</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>其中一个最长镜像子序列是 <code>[4, -5, 9, 3, -4]</code>。</li>
	<li>它的前半部分是 <code>[4, -5]</code>，和为 <code>4 + (-5) = -1</code>。</li>
	<li>中间元素 9 被忽略。</li>
	<li>它的后半部分是 <code>[3, -4]</code>，和为 <code>3 + (-4) = -1</code>。</li>
	<li>因此，该子序列是一个长度为 5 的镜像子序列。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,1,2]</span></p>

<p><strong>输出:</strong> <span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>整个数组就是一个镜像子序列。</li>
	<li>它的前半部分是 <code>[1, 2]</code>，和为 <code>1 + 2 = 3</code>。</li>
	<li>它的后半部分是 <code>[1, 2]</code>，和为 <code>1 + 2 = 3</code>。</li>
	<li>由于两部分之和相等，所以答案是 4。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong></p>

<p>不存在长度为 2 或 3 的镜像子序列，因此答案是 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 50</code></li>
	<li><code>-20 &lt;= nums[i] &lt;= 20</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：动态规划

<!-- thinking:start -->

> **思考**
>
> $n$ 达到 $50$，枚举子序列是 $2^{n}$，无法通过。镜像只要求前半段之和等于后半段之和，奇数长度时正中间的数不计入，长度为 $1$ 时差天然是 $0$。
>
> 要最大化的是长度，约束是两半和的差。差为 $0$ 才是镜像，所以状态必须把这个差留下来。
>
> 在子数组 $\textit{nums}[i..j]$ 上做区间 DP。状态是该子数组中、两半和之差为 $d$ 的最长子序列。元素落在最小值与最大值之间，一半至多 $\lfloor\textit{len}/2\rfloor$ 个数，因此 $|d|$ 不超过 $\lfloor\textit{len}/2\rfloor\cdot v$，其中 $v$ 是最大值与最小值的差。用偏移 $m$ 把可能为负的差挪到下标中间。
>
> 丢掉左端点或右端点时差不变，答案来自短一格的区间。同时取走两端时，内层差加上 $\textit{nums}[i]-\textit{nums}[j]$，长度加 $2$。只取这两个端点则长度是 $2$。按区间长度从小到大滚动，上一层和上上层分别对应少一个端点、少两个端点。整个数组上差为 $0$ 的长度就是答案。

<!-- thinking:end -->

记 $v=\max(\textit{nums})-\min(\textit{nums})$， $m=\lfloor n/2\rfloor\cdot v$。两半和的差用下标 $k$ 存储，实际差值是 $k-m$。

$f(\textit{len},i,k)$ 表示子数组 $\textit{nums}[i..i+\textit{len}-1]$ 中，两半和之差对应下标 $k$ 的最长子序列长度。 $\textit{len}=1$ 时，每个起点在差 $0$ 处的长度是 $1$。

$\textit{len}$ 从 $2$ 增加到 $n$。对起点 $i$、右端点 $j=i+\textit{len}-1$，令 $\textit{delta}=\textit{nums}[i]-\textit{nums}[j]$。只取这两个端点，得到长度 $2$、差为 $\textit{delta}$。丢掉右端点或左端点时差不变，分别从 $f(\textit{len}-1,i,k)$ 和 $f(\textit{len}-1,i+1,k)$ 转移。同时取走两端时，内层子数组的差下标是 $k-\textit{delta}$，长度加 $2$。当前长度下只计算绝对值不超过 $\lfloor\textit{len}/2\rfloor\cdot v$ 的差。

答案是 $f(n,0,m)$，即整个数组上差为 $0$ 的最大长度。

时间复杂度 $O(n^{3}\times v)$，空间复杂度 $O(n^{2}\times v)$。其中 $n$ 是数组长度， $v$ 是 $\textit{nums}$ 最大值与最小值的差。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def longestMirrorSubsequence(self, nums: list[int]) -> int:
        n = len(nums)
        mn, mx = min(nums), max(nums)
        v = mx - mn
        m = n // 2 * v
        w = m * 2 + 1

        prev = [[-inf] * w for _ in range(n)]
        for i in range(n):
            prev[i][m] = 1

        prev2 = None

        for length in range(2, n + 1):
            sz = n - length + 1
            cur = [[-inf] * w for _ in range(sz)]

            bound = length // 2 * v
            lo = m - bound
            hi = m + bound

            for i in range(sz):
                j = i + length - 1
                delta = nums[i] - nums[j]
                cur[i][delta + m] = 2

                for k in range(lo, hi + 1):
                    cur[i][k] = max(cur[i][k], prev[i][k], prev[i + 1][k])

                    kk = k - delta
                    if length >= 3 and 0 <= kk < w:
                        cur[i][k] = max(cur[i][k], prev2[i + 1][kk] + 2)

            prev2 = prev
            prev = cur

        return prev[0][m]
```

#### Java

```java
class Solution {
    public int longestMirrorSubsequence(int[] nums) {
        int n = nums.length;
        int mn = nums[0], mx = nums[0];
        for (int x : nums) {
            mn = Math.min(mn, x);
            mx = Math.max(mx, x);
        }

        int v = mx - mn;
        int m = n / 2 * v;
        int w = m * 2 + 1;
        int inf = 1000000000;

        int[][] prev = new int[n][w];
        for (int[] row : prev) {
            Arrays.fill(row, -inf);
        }
        for (int i = 0; i < n; i++) {
            prev[i][m] = 1;
        }

        int[][] prev2 = null;

        for (int len = 2; len <= n; len++) {
            int sz = n - len + 1;
            int[][] cur = new int[sz][w];
            for (int[] row : cur) {
                Arrays.fill(row, -inf);
            }

            int bound = len / 2 * v;
            int lo = m - bound;
            int hi = m + bound;

            for (int i = 0; i < sz; i++) {
                int j = i + len - 1;
                int delta = nums[i] - nums[j];
                cur[i][delta + m] = 2;

                for (int k = lo; k <= hi; k++) {
                    cur[i][k] = Math.max(
                        cur[i][k],
                        Math.max(prev[i][k], prev[i + 1][k])
                    );

                    int kk = k - delta;
                    if (len >= 3 && kk >= 0 && kk < w) {
                        cur[i][k] = Math.max(
                            cur[i][k],
                            prev2[i + 1][kk] + 2
                        );
                    }
                }
            }

            prev2 = prev;
            prev = cur;
        }

        return prev[0][m];
    }
}
```

#### C++

```cpp
class Solution {
public:
    int longestMirrorSubsequence(vector<int>& nums) {
        int n = nums.size();
        int mn = nums[0], mx = nums[0];
        for (int x : nums) {
            mn = min(mn, x);
            mx = max(mx, x);
        }

        int v = mx - mn;
        int m = n / 2 * v;
        int w = m * 2 + 1;
        const int INF = 1e9;

        vector<vector<int>> prev(n, vector<int>(w, -INF));
        for (int i = 0; i < n; i++) {
            prev[i][m] = 1;
        }

        vector<vector<int>> prev2;

        for (int len = 2; len <= n; len++) {
            int sz = n - len + 1;
            vector<vector<int>> cur(sz, vector<int>(w, -INF));

            int bound = len / 2 * v;
            int lo = m - bound;
            int hi = m + bound;

            for (int i = 0; i < sz; i++) {
                int j = i + len - 1;
                int delta = nums[i] - nums[j];

                cur[i][delta + m] = 2;

                for (int k = lo; k <= hi; k++) {
                    cur[i][k] = max({
                        cur[i][k],
                        prev[i][k],
                        prev[i + 1][k]
                    });

                    if (len >= 3) {
                        int kk = k - delta;
                        if (kk >= 0 && kk < w) {
                            cur[i][k] = max(
                                cur[i][k],
                                prev2[i + 1][kk] + 2
                            );
                        }
                    }
                }
            }

            prev2 = move(prev);
            prev = move(cur);
        }

        return prev[0][m];
    }
};
```

#### Go

```go
func longestMirrorSubsequence(nums []int) int {
	n := len(nums)
	mn, mx := nums[0], nums[0]
	for _, x := range nums {
		mn = min(mn, x)
		mx = max(mx, x)
	}

	v := mx - mn
	m := n / 2 * v
	w := m*2 + 1
	const inf = 1000000000

	prev := make([][]int, n)
	for i := range prev {
		prev[i] = make([]int, w)
		for k := range prev[i] {
			prev[i][k] = -inf
		}
		prev[i][m] = 1
	}

	var prev2 [][]int

	for length := 2; length <= n; length++ {
		sz := n - length + 1
		cur := make([][]int, sz)
		for i := range cur {
			cur[i] = make([]int, w)
			for k := range cur[i] {
				cur[i][k] = -inf
			}
		}

		bound := length / 2 * v
		lo := m - bound
		hi := m + bound

		for i := 0; i < sz; i++ {
			j := i + length - 1
			delta := nums[i] - nums[j]
			cur[i][delta+m] = 2

			for k := lo; k <= hi; k++ {
				cur[i][k] = max(
					cur[i][k],
					prev[i][k],
					prev[i+1][k],
				)

				kk := k - delta
				if length >= 3 && kk >= 0 && kk < w {
					cur[i][k] = max(
						cur[i][k],
						prev2[i+1][kk]+2,
					)
				}
			}
		}

		prev2 = prev
		prev = cur
	}

	return prev[0][m]
}
```

#### TypeScript

```ts
function longestMirrorSubsequence(nums: number[]): number {
    const n = nums.length;
    const mn = Math.min(...nums);
    const mx = Math.max(...nums);
    const v = mx - mn;
    const m = Math.floor(n / 2) * v;
    const w = m * 2 + 1;
    const inf = 1e9;

    let prev = Array.from({ length: n }, () => Array(w).fill(-inf));

    for (let i = 0; i < n; i++) {
        prev[i][m] = 1;
    }

    let prev2: number[][] | null = null;

    for (let len = 2; len <= n; len++) {
        const sz = n - len + 1;
        const cur = Array.from({ length: sz }, () => Array(w).fill(-inf));

        const bound = Math.floor(len / 2) * v;
        const lo = m - bound;
        const hi = m + bound;

        for (let i = 0; i < sz; i++) {
            const j = i + len - 1;
            const delta = nums[i] - nums[j];
            cur[i][delta + m] = 2;

            for (let k = lo; k <= hi; k++) {
                cur[i][k] = Math.max(cur[i][k], prev[i][k], prev[i + 1][k]);

                const kk = k - delta;
                if (len >= 3 && kk >= 0 && kk < w) {
                    cur[i][k] = Math.max(cur[i][k], prev2![i + 1][kk] + 2);
                }
            }
        }

        prev2 = prev;
        prev = cur;
    }

    return prev[0][m];
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
