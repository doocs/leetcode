---
comments: true
difficulty: Hard
rating: 2569
source: Biweekly Contest 153 Q3
tags:
    - Array
    - Dynamic Programming
    - Prefix Sum
    - Monotonic Queue
---

<!-- problem:start -->

# [3500. Minimum Cost to Divide Array Into Subarrays](https://leetcode.com/problems/minimum-cost-to-divide-array-into-subarrays)

[中文文档](/solution/3500-3599/3500.Minimum%20Cost%20to%20Divide%20Array%20Into%20Subarrays/README.md)

## Description

<!-- description:start -->

<p>You are given two integer arrays, <code>nums</code> and <code>cost</code>, of the same size, and an integer <code>k</code>.</p>

<p>You can divide <code>nums</code> into <span data-keyword="subarray-nonempty">subarrays</span>. The cost of the <code>i<sup>th</sup></code> subarray consisting of elements <code>nums[l..r]</code> is:</p>

<ul>
	<li><code>(nums[0] + nums[1] + ... + nums[r] + k * i) * (cost[l] + cost[l + 1] + ... + cost[r])</code>.</li>
</ul>

<p><strong>Note</strong> that <code>i</code> represents the order of the subarray: 1 for the first subarray, 2 for the second, and so on.</p>

<p>Return the <strong>minimum</strong> total cost possible from any valid division.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [3,1,4], cost = [4,6,6], k = 1</span></p>

<p><strong>Output:</strong> <span class="example-io">110</span></p>

<p><strong>Explanation:</strong></p>
The minimum total cost possible can be achieved by dividing <code>nums</code> into subarrays <code>[3, 1]</code> and <code>[4]</code>.

<ul>
	<li>The cost of the first subarray <code>[3,1]</code> is <code>(3 + 1 + 1 * 1) * (4 + 6) = 50</code>.</li>
	<li>The cost of the second subarray <code>[4]</code> is <code>(3 + 1 + 4 + 1 * 2) * 6 = 60</code>.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [4,8,5,1,14,2,2,12,1], cost = [7,2,8,4,2,2,1,1,2], k = 7</span></p>

<p><strong>Output:</strong> 985</p>

<p><strong>Explanation:</strong></p>
The minimum total cost possible can be achieved by dividing <code>nums</code> into subarrays <code>[4, 8, 5, 1]</code>, <code>[14, 2, 2]</code>, and <code>[12, 1]</code>.

<ul>
	<li>The cost of the first subarray <code>[4, 8, 5, 1]</code> is <code>(4 + 8 + 5 + 1 + 7 * 1) * (7 + 2 + 8 + 4) = 525</code>.</li>
	<li>The cost of the second subarray <code>[14, 2, 2]</code> is <code>(4 + 8 + 5 + 1 + 14 + 2 + 2 + 7 * 2) * (2 + 2 + 1) = 250</code>.</li>
	<li>The cost of the third subarray <code>[12, 1]</code> is <code>(4 + 8 + 5 + 1 + 14 + 2 + 2 + 12 + 1 + 7 * 3) * (1 + 2) = 210</code>.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>cost.length == nums.length</code></li>
	<li><code>1 &lt;= nums[i], cost[i] &lt;= 1000</code></li>
	<li><code>1 &lt;= k &lt;= 1000</code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Convex Hull Trick

<!-- thinking:start -->

> **Thinking**
>
> Trying every split takes $2^{n-1}$ ways, and the plain DP over the previous cut is $O(n^2)$. With $n \le 1000$ neither one passes.
>
> The cost of the segment $[i+1,j]$ is linear in the cut $i$. After the prefixes are fixed, each cut is a line of slope $-\textit{prefC}[i]$, and the query $x=\textit{prefN}[j]+k$ only moves right. A deque keeps the lower hull, so each $j$ is answered in amortized $O(1)$.

<!-- thinking:end -->

Let $\textit{prefN}[j]=\sum_{t=1}^{j}\textit{nums}[t-1]$ and $\textit{prefC}[j]=\sum_{t=1}^{j}\textit{cost}[t-1]$, both $0$ at index $0$. A segment that starts after cut $i$ and ends at $j$ costs

$$dp[j]=dp[i]+\textit{prefN}[j]\cdot(\textit{prefC}[j]-\textit{prefC}[i])+k\cdot(\textit{prefC}[n]-\textit{prefC}[i]).$$

That is a line of slope $-\textit{prefC}[i]$ evaluated at $x=\textit{prefN}[j]+k$:

$$dp[j]=\textit{prefN}[j]\cdot\textit{prefC}[j]+k\cdot\textit{prefC}[n]+\min_i(dp[i]-\textit{prefC}[i]\cdot x).$$

Slopes decrease as $i$ grows and the query only moves right, so the lower hull sits in a deque. The head drops a line that is no longer better than the next one. Before a new line enters, the tail drops lines that are no longer vertices. The test is an integer cross-multiplication, not a floating-point division.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def minimumCost(self, nums: list[int], cost: list[int], k: int) -> int:
        n = len(nums)
        pref_nums = [0] * (n + 1)
        pref_cost = [0] * (n + 1)
        for i in range(n):
            pref_nums[i + 1] = pref_nums[i] + nums[i]
            pref_cost[i + 1] = pref_cost[i] + cost[i]

        dp = [0] * (n + 1)
        q = [0] * (n + 1)
        head = 0
        tail = 0

        def eval_line(i: int, x: int) -> int:
            return dp[i] - pref_cost[i] * x

        def is_redundant(l1: int, l2: int, l3: int) -> bool:
            return (dp[l3] - dp[l2]) * (pref_cost[l2] - pref_cost[l1]) <= (
                dp[l2] - dp[l1]
            ) * (pref_cost[l3] - pref_cost[l2])

        q[tail] = 0
        tail += 1

        for j in range(1, n + 1):
            x = pref_nums[j] + k

            while head + 1 < tail and eval_line(q[head], x) >= eval_line(
                q[head + 1], x
            ):
                head += 1

            best = q[head]
            dp[j] = pref_nums[j] * pref_cost[j] + k * pref_cost[n] + eval_line(best, x)

            while tail - head >= 2 and is_redundant(q[tail - 2], q[tail - 1], j):
                tail -= 1
            q[tail] = j
            tail += 1

        return dp[n]
```

#### Java

```java
class Solution {
    public long minimumCost(int[] nums, int[] cost, int k) {
        int n = nums.length;
        long[] prefN = new long[n + 1];
        long[] prefC = new long[n + 1];
        for (int i = 0; i < n; i++) {
            prefN[i + 1] = prefN[i] + nums[i];
            prefC[i + 1] = prefC[i] + cost[i];
        }

        long[] dp = new long[n + 1];
        int[] q = new int[n + 1];
        int head = 0, tail = 0;

        q[tail++] = 0;

        for (int j = 1; j <= n; j++) {
            long x = prefN[j] + k;

            while (
                head + 1 < tail && eval(q[head], x, dp, prefC) >= eval(q[head + 1], x, dp, prefC)) {
                head++;
            }

            int best = q[head];
            dp[j] = prefN[j] * prefC[j] + (long) k * prefC[n] + eval(best, x, dp, prefC);

            while (tail - head >= 2 && isRedundant(q[tail - 2], q[tail - 1], j, dp, prefC)) {
                tail--;
            }
            q[tail++] = j;
        }

        return dp[n];
    }

    private long eval(int i, long x, long[] dp, long[] prefC) {
        return dp[i] - prefC[i] * x;
    }

    private boolean isRedundant(int l1, int l2, int l3, long[] dp, long[] prefC) {
        long left = dp[l3] - dp[l2];
        long right = dp[l2] - dp[l1];
        return left * (prefC[l2] - prefC[l1]) <= right * (prefC[l3] - prefC[l2]);
    }
}
```

#### C++

```cpp
class Solution {
public:
    long long minimumCost(vector<int>& nums, vector<int>& cost, int k) {
        int n = nums.size();
        vector<long long> prefN(n + 1, 0), prefC(n + 1, 0);
        for (int i = 0; i < n; ++i) {
            prefN[i + 1] = prefN[i] + nums[i];
            prefC[i + 1] = prefC[i] + cost[i];
        }

        vector<long long> dp(n + 1, 0);
        vector<int> q(n + 1);
        int head = 0, tail = 0;

        auto eval = [&](int i, long long x) {
            return dp[i] - prefC[i] * x;
        };

        auto isRedundant = [&](int l1, int l2, int l3) {
            __int128_t lhs = (__int128_t) (dp[l3] - dp[l2]) * (prefC[l2] - prefC[l1]);
            __int128_t rhs = (__int128_t) (dp[l2] - dp[l1]) * (prefC[l3] - prefC[l2]);
            return lhs <= rhs;
        };

        q[tail++] = 0;

        for (int j = 1; j <= n; ++j) {
            long long x = prefN[j] + k;

            while (head + 1 < tail && eval(q[head], x) >= eval(q[head + 1], x)) {
                head++;
            }

            int best = q[head];
            dp[j] = prefN[j] * prefC[j] + (long long) k * prefC[n] + eval(best, x);

            while (tail - head >= 2 && isRedundant(q[tail - 2], q[tail - 1], j)) {
                tail--;
            }
            q[tail++] = j;
        }

        return dp[n];
    }
};
```

#### Go

```go
func minimumCost(nums []int, cost []int, k int) int64 {
	n := len(nums)
	prefN := make([]int64, n+1)
	prefC := make([]int64, n+1)
	for i := 0; i < n; i++ {
		prefN[i+1] = prefN[i] + int64(nums[i])
		prefC[i+1] = prefC[i] + int64(cost[i])
	}

	dp := make([]int64, n+1)
	q := make([]int, n+1)
	head, tail := 0, 0

	eval := func(i int, x int64) int64 {
		return dp[i] - prefC[i]*x
	}

	isRedundant := func(l1, l2, l3 int) bool {
		left := dp[l3] - dp[l2]
		right := dp[l2] - dp[l1]
		return left*(prefC[l2]-prefC[l1]) <= right*(prefC[l3]-prefC[l2])
	}

	q[tail] = 0
	tail++

	for j := 1; j <= n; j++ {
		x := prefN[j] + int64(k)

		for head+1 < tail && eval(q[head], x) >= eval(q[head+1], x) {
			head++
		}

		best := q[head]
		dp[j] = prefN[j]*prefC[j] + int64(k)*prefC[n] + eval(best, x)

		for tail-head >= 2 && isRedundant(q[tail-2], q[tail-1], j) {
			tail--
		}
		q[tail] = j
		tail++
	}

	return dp[n]
}
```

#### TypeScript

```ts
function minimumCost(nums: number[], cost: number[], k: number): number {
    const n = nums.length;
    const prefN = new BigInt64Array(n + 1);
    const prefC = new BigInt64Array(n + 1);
    for (let i = 0; i < n; i++) {
        prefN[i + 1] = prefN[i] + BigInt(nums[i]);
        prefC[i + 1] = prefC[i] + BigInt(cost[i]);
    }

    const dp = new BigInt64Array(n + 1);
    const q = new Int32Array(n + 1);
    let head = 0,
        tail = 0;

    const bigK = BigInt(k);

    function evalLine(i: number, x: bigint): bigint {
        return dp[i] - prefC[i] * x;
    }

    function isRedundant(l1: number, l2: number, l3: number): boolean {
        const lhs = (dp[l3] - dp[l2]) * (prefC[l2] - prefC[l1]);
        const rhs = (dp[l2] - dp[l1]) * (prefC[l3] - prefC[l2]);
        return lhs <= rhs;
    }

    q[tail++] = 0;

    for (let j = 1; j <= n; j++) {
        const x = prefN[j] + bigK;

        while (head + 1 < tail && evalLine(q[head], x) >= evalLine(q[head + 1], x)) {
            head++;
        }

        const best = q[head];
        dp[j] = prefN[j] * prefC[j] + bigK * prefC[n] + evalLine(best, x);

        while (tail - head >= 2 && isRedundant(q[tail - 2], q[tail - 1], j)) {
            tail--;
        }
        q[tail++] = j;
    }

    return Number(dp[n]);
}
```

#### JavaScript

```js
/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function (nums, cost, k) {
    const n = nums.length;
    const prefN = new BigInt64Array(n + 1);
    const prefC = new BigInt64Array(n + 1);
    for (let i = 0; i < n; i++) {
        prefN[i + 1] = prefN[i] + BigInt(nums[i]);
        prefC[i + 1] = prefC[i] + BigInt(cost[i]);
    }

    const dp = new BigInt64Array(n + 1);
    const q = new Int32Array(n + 1);
    let head = 0,
        tail = 0;

    const bigK = BigInt(k);

    function evalLine(i, x) {
        return dp[i] - prefC[i] * x;
    }

    function isRedundant(l1, l2, l3) {
        const lhs = (dp[l3] - dp[l2]) * (prefC[l2] - prefC[l1]);
        const rhs = (dp[l2] - dp[l1]) * (prefC[l3] - prefC[l2]);
        return lhs <= rhs;
    }

    q[tail++] = 0;

    for (let j = 1; j <= n; j++) {
        const x = prefN[j] + bigK;

        while (head + 1 < tail && evalLine(q[head], x) >= evalLine(q[head + 1], x)) {
            head++;
        }

        const best = q[head];
        dp[j] = prefN[j] * prefC[j] + bigK * prefC[n] + evalLine(best, x);

        while (tail - head >= 2 && isRedundant(q[tail - 2], q[tail - 1], j)) {
            tail--;
        }
        q[tail++] = j;
    }

    return Number(dp[n]);
};
```

#### C#

```cs
public class Solution {
    public long MinimumCost(int[] nums, int[] cost, int k) {
        int n = nums.Length;
        long[] prefN = new long[n + 1];
        long[] prefC = new long[n + 1];
        for (int i = 0; i < n; i++) {
            prefN[i + 1] = prefN[i] + nums[i];
            prefC[i + 1] = prefC[i] + cost[i];
        }

        long[] dp = new long[n + 1];
        int[] q = new int[n + 1];
        int head = 0, tail = 0;

        q[tail++] = 0;

        for (int j = 1; j <= n; j++) {
            long x = prefN[j] + k;

            while (head + 1 < tail && Eval(q[head], x, dp, prefC) >= Eval(q[head + 1], x, dp, prefC)) {
                head++;
            }

            int best = q[head];
            dp[j] = prefN[j] * prefC[j] + (long)k * prefC[n] + Eval(best, x, dp, prefC);

            while (tail - head >= 2 && IsRedundant(q[tail - 2], q[tail - 1], j, dp, prefC)) {
                tail--;
            }
            q[tail++] = j;
        }

        return dp[n];
    }

    private long Eval(int i, long x, long[] dp, long[] prefC) {
        return dp[i] - prefC[i] * x;
    }

    private bool IsRedundant(int l1, int l2, int l3, long[] dp, long[] prefC) {
        long left = dp[l3] - dp[l2];
        long right = dp[l2] - dp[l1];
        return left * (prefC[l2] - prefC[l1]) <= right * (prefC[l3] - prefC[l2]);
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
