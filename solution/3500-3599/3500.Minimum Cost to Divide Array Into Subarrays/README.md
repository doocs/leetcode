---
comments: true
difficulty: 困难
rating: 2569
source: 第 153 场双周赛 Q3
tags:
    - 数组
    - 动态规划
    - 前缀和
---

<!-- problem:start -->

# [3500. 将数组分割为子数组的最小代价](https://leetcode.cn/problems/minimum-cost-to-divide-array-into-subarrays)

[English Version](/solution/3500-3599/3500.Minimum%20Cost%20to%20Divide%20Array%20Into%20Subarrays/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你两个长度相等的整数数组&nbsp;<code>nums</code> 和 <code>cost</code>，和一个整数 <code>k</code>。</p>

<p>你可以将 <code>nums</code> 分割成多个子数组。第 <code>i</code>&nbsp;个子数组由元素 <code>nums[l..r]</code> 组成，其代价为：</p>

<ul>
	<li><code>(nums[0] + nums[1] + ... + nums[r] + k * i) * (cost[l] + cost[l + 1] + ... + cost[r])</code>。</li>
</ul>

<p><strong>注意</strong>，<code>i</code> 表示子数组的顺序：第一个子数组为 1，第二个为 2，依此类推。</p>

<p>返回通过任何有效划分得到的 <strong>最小</strong> 总代价。</p>

<p><strong>子数组</strong> 是一个连续的 <b>非空</b> 元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,4], cost = [4,6,6], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">110</span></p>

<p><strong>解释：</strong></p>
将 <code>nums</code> 分割为子数组 <code>[3, 1]</code> 和 <code>[4]</code>&nbsp;，得到最小总代价。

<ul>
	<li>第一个子数组 <code>[3,1]</code> 的代价是 <code>(3 + 1 + 1 * 1) * (4 + 6) = 50</code>。</li>
	<li>第二个子数组 <code>[4]</code> 的代价是 <code>(3 + 1 + 4 + 1 * 2) * 6 = 60</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,8,5,1,14,2,2,12,1], cost = [7,2,8,4,2,2,1,1,2], k = 7</span></p>

<p><strong>输出：</strong> 985</p>

<p><strong>解释：</strong></p>
将 <code>nums</code> 分割为子数组 <code>[4, 8, 5, 1]</code>&nbsp;，<code>[14, 2, 2]</code> 和 <code>[12, 1]</code>&nbsp;，得到最小总代价。

<ul>
	<li>第一个子数组 <code>[4, 8, 5, 1]</code> 的代价是 <code>(4 + 8 + 5 + 1 + 7 * 1) * (7 + 2 + 8 + 4) = 525</code>。</li>
	<li>第二个子数组 <code>[14, 2, 2]</code> 的代价是 <code>(4 + 8 + 5 + 1 + 14 + 2 + 2 + 7 * 2) * (2 + 2 + 1) = 250</code>。</li>
	<li>第三个子数组 <code>[12, 1]</code> 的代价是 <code>(4 + 8 + 5 + 1 + 14 + 2 + 2 + 12 + 1 + 7 * 3) * (1 + 2) = 210</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>cost.length == nums.length</code></li>
	<li><code>1 &lt;= nums[i], cost[i] &lt;= 1000</code></li>
	<li><code>1 &lt;= k &lt;= 1000</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一

<!-- thinking:start -->

> **思考**
>
> 划分方案数为 $2^{n-1}$，而 $n \le 1000$，枚举全部切分不可行。第 $i$ 段 $[l,r]$ 的代价为 $(\textit{prefN}[r] + k \cdot i) \cdot (\textit{prefC}[r] - \textit{prefC}[l-1])$，只依赖前缀和与段序号。
>
> 为此定义将前 $j$ 个元素划分的最小代价，枚举上一段终点即可在 $O(n^2)$ 内递推。代价中与段数线性相关的 $k \cdot i$ 可并入同一前缀和框架，无需另建图模型。

<!-- thinking:end -->

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def minimumCost(self, nums: list[int], cost: list[int], k: int) -> int:
        n = len(nums)
        prefN = [0] * (n + 1)
        prefC = [0] * (n + 1)
        for i in range(n):
            prefN[i + 1] = prefN[i] + nums[i]
            prefC[i + 1] = prefC[i] + cost[i]

        dp = [0] * (n + 1)
        q = [0] * (n + 1)
        head = 0
        tail = 0

        def eval_line(i: int, x: int) -> int:
            return dp[i] - prefC[i] * x

        def is_redundant(l1: int, l2: int, l3: int) -> bool:
            return (dp[l3] - dp[l2]) * (prefC[l2] - prefC[l1]) <= (dp[l2] - dp[l1]) * (prefC[l3] - prefC[l2])

        q[tail] = 0
        tail += 1

        for j in range(1, n + 1):
            x = prefN[j] + k

            while head + 1 < tail and eval_line(q[head], x) >= eval_line(q[head + 1], x):
                head += 1

            best = q[head]
            dp[j] = prefN[j] * prefC[j] + k * prefC[n] + eval_line(best, x)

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

            while (head + 1 < tail && eval(q[head], x, dp, prefC) >= eval(q[head + 1], x, dp, prefC)) {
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
        double x23 = (double) (dp[l3] - dp[l2]) / (prefC[l3] - prefC[l2]);
        double x12 = (double) (dp[l2] - dp[l1]) / (prefC[l2] - prefC[l1]);
        return x23 <= x12;
    }
}
```

#### C++

```cpp
static const auto fast_io = []() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}();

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

        auto is_redundant = [&](int l1, int l2, int l3) {
            __int128_t lhs = (__int128_t)(dp[l3] - dp[l2]) * (prefC[l2] - prefC[l1]);
            __int128_t rhs = (__int128_t)(dp[l2] - dp[l1]) * (prefC[l3] - prefC[l2]);
            return lhs <= rhs;
        };

        q[tail++] = 0;

        for (int j = 1; j <= n; ++j) {
            long long x = prefN[j] + k;

            while (head + 1 < tail && eval(q[head], x) >= eval(q[head + 1], x)) {
                head++;
            }

            int best = q[head];
            dp[j] = prefN[j] * prefC[j] + (long long)k * prefC[n] + eval(best, x);

            while (tail - head >= 2 && is_redundant(q[tail - 2], q[tail - 1], j)) {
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
        x23 := float64(dp[l3]-dp[l2]) / float64(prefC[l3]-prefC[l2])
        x12 := float64(dp[l2]-dp[l1]) / float64(prefC[l2]-prefC[l1])
        return x23 <= x12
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
        double x23 = (double)(dp[l3] - dp[l2]) / (prefC[l3] - prefC[l2]);
        double x12 = (double)(dp[l2] - dp[l1]) / (prefC[l2] - prefC[l1]);
        return x23 <= x12;
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
