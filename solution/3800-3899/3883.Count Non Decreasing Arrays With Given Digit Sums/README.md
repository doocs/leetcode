---
comments: true
difficulty: 困难
rating: 2172
source: 第 179 场双周赛 Q4
tags:
    - 数组
    - 动态规划
    - 前缀和
---

<!-- problem:start -->

# [3883. 统计满足数位和数组的非递减数组数目](https://leetcode.cn/problems/count-non-decreasing-arrays-with-given-digit-sums)

[English Version](/solution/3800-3899/3883.Count%20Non%20Decreasing%20Arrays%20With%20Given%20Digit%20Sums/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个长度为 <code>n</code> 的整数数组 <code>digitSum</code>。</p>

<p>如果一个长度为 <code>n</code> 的数组 <code>arr</code> 满足以下条件，则认为它是 <strong>有效</strong> 的：</p>

<ul>
	<li><code>0 &lt;= arr[i] &lt;= 5000</code></li>
	<li>它是 <strong>非递减</strong> 的。</li>
	<li><code>arr[i]</code> 的 <strong>数位和</strong> <strong>等于</strong> <code>digitSum[i]</code>。</li>
</ul>

<p>返回一个整数，表示 <strong>不同的有效数组</strong> 的数量。由于答案可能很大，请将其对 <code>10<sup>9</sup> + 7</code> 取模后返回。</p>

<p>如果一个数组的每个元素都大于或等于它的前一个元素（如果存在），则称该数组是 <strong>非递减</strong> 的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">digitSum = [25,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>数位和为 25 的数字有 799、889、898、979、988 和 997。</p>

<p>数位和为 1 且可以出现在这些值之后同时保持数组非递减的唯一数字是 1000。</p>

<p>因此，有效数组为 <code>[799, 1000]</code>、<code>[889, 1000]</code>、<code>[898, 1000]</code>、<code>[979, 1000]</code>、<code>[988, 1000]</code> 和 <code>[997, 1000]</code>。</p>

<p>因此，答案是 6。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">digitSum = [1]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>有效数组为 <code>[1]</code>、<code>[10]</code>、<code>[100]</code> 和 <code>[1000]</code>。</p>

<p>因此，答案是 4。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">digitSum = [2,49,23]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>在范围 [0, 5000] 内没有数位和为 49 的整数。因此，答案是 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= digitSum.length &lt;= 1000</code></li>
	<li><code>0 &lt;= digitSum[i] &lt;= 50</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一

<!-- thinking:start -->

> **思考**
>
> 构造非递减、 $0 \le \textit{arr}[i] \le 5000$ 且数位和等于 $\textit{digitSum}[i]$ 的数组个数。 $n \le 1000$，数位和 $\le 50$。
>
> 相邻非递减把问题收成按位置选值，且当前值 $\ge$ 上一个。每个数位和对应有限个候选整数。
>
> 可对每个和预处理合法数，再 DP：位置 $i$、上一个取值，转移为不小于它的候选。
>
> 模 $10^9+7$。值上界 $5000$，需控制状态，按候选排序后前缀和加速转移。

<!-- thinking:end -->
<!-- tabs:start -->

#### Python3

```python
class Solution:
    def countArrays(self, digitSum: list[int]) -> int:
        MOD = 1_000_000_007

        if any(d > 31 for d in digitSum):
            return 0

        nums_with_sum = [[] for _ in range(32)]
        for i in range(5001):
            s = 0
            temp = i
            while temp:
                s += temp % 10
                temp //= 10
            nums_with_sum[s].append(i)

        first = nums_with_sum[digitSum[0]]
        if not first:
            return 0

        dp = [1] * len(first)

        for i in range(1, len(digitSum)):
            prev_nums = nums_with_sum[digitSum[i - 1]]
            curr_nums = nums_with_sum[digitSum[i]]

            if not curr_nums:
                return 0

            next_dp = [0] * len(curr_nums)
            running_sum = 0
            j = 0
            prev_len = len(prev_nums)

            for k in range(len(curr_nums)):
                curr_val = curr_nums[k]
                while j < prev_len and prev_nums[j] <= curr_val:
                    running_sum += dp[j]
                    if running_sum >= MOD:
                        running_sum -= MOD
                    j += 1
                next_dp[k] = running_sum

            if j == 0:
                return 0

            dp = next_dp

        return sum(dp) % MOD
```

#### Java

```java
class Solution {
    public int countArrays(int[] digitSum) {
        final int MOD = 1_000_000_007;

        for (int d : digitSum) {
            if (d > 31) return 0;
        }

        int[] count = new int[32];
        for (int i = 0; i <= 5000; i++) {
            int s = 0, temp = i;
            while (temp > 0) {
                s += temp % 10;
                temp /= 10;
            }
            count[s]++;
        }

        int[][] numsWithSum = new int[32][];
        for (int s = 0; s < 32; s++) {
            numsWithSum[s] = new int[count[s]];
        }

        int[] ptr = new int[32];
        for (int i = 0; i <= 5000; i++) {
            int s = 0, temp = i;
            while (temp > 0) {
                s += temp % 10;
                temp /= 10;
            }
            numsWithSum[s][ptr[s]++] = i;
        }

        int[] first = numsWithSum[digitSum[0]];
        if (first.length == 0) return 0;

        int[] dp = new int[first.length];
        Arrays.fill(dp, 1);

        for (int i = 1; i < digitSum.length; i++) {
            int[] prevNums = numsWithSum[digitSum[i - 1]];
            int[] currNums = numsWithSum[digitSum[i]];

            if (currNums.length == 0) return 0;

            int[] nextDp = new int[currNums.length];
            int runningSum = 0;
            int j = 0;

            for (int k = 0; k < currNums.length; k++) {
                while (j < prevNums.length && prevNums[j] <= currNums[k]) {
                    runningSum += dp[j];
                    if (runningSum >= MOD) runningSum -= MOD;
                    j++;
                }
                nextDp[k] = runningSum;
            }

            if (j == 0) return 0;
            dp = nextDp;
        }

        int total = 0;
        for (int val : dp) {
            total += val;
            if (total >= MOD) total -= MOD;
        }

        return total;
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
    int countArrays(vector<int>& digitSum) {
        const int MOD = 1e9 + 7;

        for (int d : digitSum) {
            if (d > 31) return 0;
        }

        vector<int> nums_with_sum[32];
        for (int i = 0; i <= 5000; ++i) {
            int s = 0, temp = i;
            while (temp > 0) {
                s += temp % 10;
                temp /= 10;
            }
            nums_with_sum[s].push_back(i);
        }

        const auto& first = nums_with_sum[digitSum[0]];
        if (first.empty()) return 0;

        vector<int> dp(first.size(), 1);

        for (size_t i = 1; i < digitSum.size(); ++i) {
            const auto& prev_nums = nums_with_sum[digitSum[i - 1]];
            const auto& curr_nums = nums_with_sum[digitSum[i]];

            if (curr_nums.empty()) return 0;

            vector<int> next_dp(curr_nums.size(), 0);
            int running_sum = 0;
            size_t j = 0;

            for (size_t k = 0; k < curr_nums.size(); ++k) {
                while (j < prev_nums.size() && prev_nums[j] <= curr_nums[k]) {
                    running_sum += dp[j];
                    if (running_sum >= MOD) running_sum -= MOD;
                    j++;
                }
                next_dp[k] = running_sum;
            }

            if (j == 0) return 0;
            dp = move(next_dp);
        }

        int total = 0;
        for (int val : dp) {
            total += val;
            if (total >= MOD) total -= MOD;
        }

        return total;
    }
};
```

#### Go

```go
func countArrays(digitSum []int) int {
    const MOD = 1_000_000_007

    for _, d := range digitSum {
        if d > 31 {
            return 0
        }
    }

    numsWithSum := make([][]int, 32)
    for i := 0; i <= 5000; i++ {
        s, temp := 0, i
        for temp > 0 {
            s += temp % 10
            temp /= 10
        }
        numsWithSum[s] = append(numsWithSum[s], i)
    }

    first := numsWithSum[digitSum[0]]
    if len(first) == 0 {
        return 0
    }

    dp := make([]int, len(first))
    for i := range dp {
        dp[i] = 1
    }

    for i := 1; i < len(digitSum); i++ {
        prevNums := numsWithSum[digitSum[i-1]]
        currNums := numsWithSum[digitSum[i]]

        if len(currNums) == 0 {
            return 0
        }

        nextDp := make([]int, len(currNums))
        runningSum := 0
        j := 0

        for k := 0; k < len(currNums); k++ {
            for j < len(prevNums) && prevNums[j] <= currNums[k] {
                runningSum += dp[j]
                if runningSum >= MOD {
                    runningSum -= MOD
                }
                j++
            }
            nextDp[k] = runningSum
        }

        if j == 0 {
            return 0
        }
        dp = nextDp
    }

    total := 0
    for _, val := range dp {
        total += val
        if total >= MOD {
            total -= MOD
        }
    }

    return total
}
```

#### TypeScript

```ts
function countArrays(digitSum: number[]): number {
    const MOD = 1_000_000_007;

    for (let i = 0; i < digitSum.length; i++) {
        if (digitSum[i] > 31) return 0;
    }

    const numsWithSum: number[][] = Array.from({ length: 32 }, () => []);
    for (let i = 0; i <= 5000; i++) {
        let s = 0,
            temp = i;
        while (temp > 0) {
            s += temp % 10;
            temp = Math.floor(temp / 10);
        }
        numsWithSum[s].push(i);
    }

    const first = numsWithSum[digitSum[0]];
    if (first.length === 0) return 0;

    let dp = new Int32Array(first.length);
    dp.fill(1);

    for (let i = 1; i < digitSum.length; i++) {
        const prevNums = numsWithSum[digitSum[i - 1]];
        const currNums = numsWithSum[digitSum[i]];

        if (currNums.length === 0) return 0;

        const nextDp = new Int32Array(currNums.length);
        let runningSum = 0;
        let j = 0;

        for (let k = 0; k < currNums.length; k++) {
            while (j < prevNums.length && prevNums[j] <= currNums[k]) {
                runningSum += dp[j];
                if (runningSum >= MOD) runningSum -= MOD;
                j++;
            }
            nextDp[k] = runningSum;
        }

        if (j === 0) return 0;
        dp = nextDp;
    }

    let total = 0;
    for (let i = 0; i < dp.length; i++) {
        total += dp[i];
        if (total >= MOD) total -= MOD;
    }

    return total;
}
```

#### JavaScript

```js
/**
 * @param {number[]} digitSum
 * @return {number}
 */
var countArrays = function (digitSum) {
    const MOD = 1000000007;

    for (let i = 0; i < digitSum.length; i++) {
        if (digitSum[i] > 31) return 0;
    }

    const numsWithSum = Array.from({ length: 32 }, () => []);
    for (let i = 0; i <= 5000; i++) {
        let s = 0,
            temp = i;
        while (temp > 0) {
            s += temp % 10;
            temp = Math.floor(temp / 10);
        }
        numsWithSum[s].push(i);
    }

    const first = numsWithSum[digitSum[0]];
    if (first.length === 0) return 0;

    let dp = new Int32Array(first.length);
    dp.fill(1);

    for (let i = 1; i < digitSum.length; i++) {
        const prevNums = numsWithSum[digitSum[i - 1]];
        const currNums = numsWithSum[digitSum[i]];

        if (currNums.length === 0) return 0;

        const nextDp = new Int32Array(currNums.length);
        let runningSum = 0;
        let j = 0;

        for (let k = 0; k < currNums.length; k++) {
            while (j < prevNums.length && prevNums[j] <= currNums[k]) {
                runningSum += dp[j];
                if (runningSum >= MOD) runningSum -= MOD;
                j++;
            }
            nextDp[k] = runningSum;
        }

        if (j === 0) return 0;
        dp = nextDp;
    }

    let total = 0;
    for (let i = 0; i < dp.length; i++) {
        total += dp[i];
        if (total >= MOD) total -= MOD;
    }

    return total;
};
```

#### C#

```cs
public class Solution {
    public int CountArrays(int[] digitSum) {
        const int MOD = 1_000_000_007;

        foreach (int d in digitSum) {
            if (d > 31) return 0;
        }

        int[] count = new int[32];
        for (int i = 0; i <= 5000; i++) {
            int s = 0, temp = i;
            while (temp > 0) {
                s += temp % 10;
                temp /= 10;
            }
            count[s]++;
        }

        int[][] numsWithSum = new int[32][];
        for (int s = 0; s < 32; s++) {
            numsWithSum[s] = new int[count[s]];
        }

        int[] ptr = new int[32];
        for (int i = 0; i <= 5000; i++) {
            int s = 0, temp = i;
            while (temp > 0) {
                s += temp % 10;
                temp /= 10;
            }
            numsWithSum[s][ptr[s]++] = i;
        }

        int[] first = numsWithSum[digitSum[0]];
        if (first.Length == 0) return 0;

        int[] dp = new int[first.Length];
        Array.Fill(dp, 1);

        for (int i = 1; i < digitSum.Length; i++) {
            int[] prevNums = numsWithSum[digitSum[i - 1]];
            int[] currNums = numsWithSum[digitSum[i]];

            if (currNums.Length == 0) return 0;

            int[] nextDp = new int[currNums.Length];
            int runningSum = 0;
            int j = 0;

            for (int k = 0; k < currNums.Length; k++) {
                while (j < prevNums.Length && prevNums[j] <= currNums[k]) {
                    runningSum += dp[j];
                    if (runningSum >= MOD) runningSum -= MOD;
                    j++;
                }
                nextDp[k] = runningSum;
            }

            if (j == 0) return 0;
            dp = nextDp;
        }

        int total = 0;
        foreach (int val in dp) {
            total += val;
            if (total >= MOD) total -= MOD;
        }

        return total;
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
