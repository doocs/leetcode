---
comments: true
difficulty: Hard
rating: 2172
source: Biweekly Contest 179 Q4
tags:
    - Array
    - Dynamic Programming
    - Prefix Sum
---

<!-- problem:start -->

# [3883. Count Non Decreasing Arrays With Given Digit Sums](https://leetcode.com/problems/count-non-decreasing-arrays-with-given-digit-sums)

[中文文档](/solution/3800-3899/3883.Count%20Non%20Decreasing%20Arrays%20With%20Given%20Digit%20Sums/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>digitSum</code> of length <code>n</code>.</p>

<p>An array <code>arr</code> of length <code>n</code> is considered <strong>valid</strong> if:</p>

<ul>
	<li><code>0 &lt;= arr[i] &lt;= 5000</code></li>
	<li>it is <strong>non-decreasing</strong>.</li>
	<li>the <strong>sum of the digits</strong> of <code>arr[i]</code> <strong>equals</strong> <code>digitSum[i]</code>.</li>
</ul>

<p>Return an integer denoting the number of <strong>distinct valid arrays</strong>. Since the answer may be large, return it modulo <code>10<sup>9</sup> + 7</code>.</p>

<p>An array is said to be <strong>non-decreasing</strong> if each element is greater than or equal to the previous element, if it exists.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">digitSum = [25,1]</span></p>

<p><strong>Output:</strong> <span class="example-io">6</span></p>

<p><strong>Explanation:</strong></p>

<p>Numbers whose sum of digits is 25 are 799, 889, 898, 979, 988, and 997.</p>

<p>The only number whose sum of digits is 1 that can appear after these values while keeping the array non-decreasing is 1000.</p>

<p>Thus, the valid arrays are <code>[799, 1000]</code>, <code>[889, 1000]</code>, <code>[898, 1000]</code>, <code>[979, 1000]</code>, <code>[988, 1000]</code>, and <code>[997, 1000]</code>.</p>

<p>Hence, the answer is 6.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">digitSum = [1]</span></p>

<p><strong>Output:</strong> <span class="example-io">4</span></p>

<p><strong>Explanation:</strong></p>

<p>The valid arrays are <code>[1]</code>, <code>[10]</code>, <code>[100]</code>, and <code>[1000]</code>.</p>

<p>Thus, the answer is 4.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">digitSum = [2,49,23]</span></p>

<p><strong>Output:</strong> <span class="example-io">0</span></p>

<p><strong>Explanation:</strong></p>

<p>There is no integer in the range [0, 5000] whose sum of digits is 49. Thus, the answer is 0.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= digitSum.length &lt;= 1000</code></li>
	<li><code>0 &lt;= digitSum[i] &lt;= 50</code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Dynamic Programming

<!-- thinking:start -->

> **Thinking**
>
> Count nondecreasing arrays with $0 \le \textit{arr}[i] \le 5000$ whose digit sums equal $\textit{digitSum}[i]$. $n \le 1000$ and digit sums $\le 50$.
>
> Monotonicity reduces the task to choosing a value at each index no smaller than the previous. Each digit sum has finitely many candidates.
>
> Precompute legal numbers per sum, then DP on index and last value, moving to a candidate at least as large.
>
> Modulo $10^9+7$. Values go up to $5000$, so sort candidates and use prefix sums to speed transitions.

<!-- thinking:end -->

If any digit sum is greater than $31$, the answer is $0$. Group every integer in $[0,5000]$ by its digit sum. Each group is sorted.

$dp$ counts the ways to fill the prefix and end at a value in the previous group. Every value in the first group has $1$ way. Both groups are sorted, so the move to the next group uses one pointer: every previous value that is at most the current candidate is added into a running sum, modulo $10^9+7$. The answer is the sum of the last group.

The time complexity is $O(n \times M+U)$, and the space complexity is $O(U)$, where $n$ is the length of $\textit{digitSum}$, $M$ is the number of integers with one digit sum, and $U=5001$.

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
