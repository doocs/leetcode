---
comments: true
difficulty: 中等
rating: 1697
source: 第 533 场周赛 Q3
---

<!-- problem:start -->

# [4150. 统计好数组的数目](https://leetcode.cn/problems/count-good-arrays)

[English Version](/solution/4100-4199/4150.Count%20Good%20Arrays/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>将 <strong>每个</strong> <code>nums[i]</code> 替换为区间 <code>[1, nums[i]]</code>（含两端）内的任意整数。</p>

<p>如果一个数组中任意一对 <strong>相邻</strong> 元素的 <strong>绝对差</strong> 都 <strong>至多</strong> 为 1，则称该数组为 <strong>好数组</strong>。长度为 1 的数组一定是好数组。</p>

<p>返回可以得到的 <strong>不同</strong> 好数组的数目。</p>

<p>由于答案可能很大，请返回答案对 <code>10<sup>9</sup> + 7</code> <strong>取模</strong> 的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,100,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>好数组有 <code>[1, 1, 1]</code>、<code>[1, 1, 2]</code>、<code>[1, 2, 1]</code>、<code>[1, 2, 2]</code> 和 <code>[1, 2, 3]</code>。因此，答案为 5。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [100,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>好数组有 <code>[1, 1, 1]</code>、<code>[1, 1, 2]</code>、<code>[2, 1, 1]</code> 和 <code>[2, 1, 2]</code>。因此，答案为 4。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,100,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>好数组有 <code>[1, 1, 1]</code>、<code>[1, 1, 2]</code>、<code>[1, 2, 1]</code>、<code>[1, 2, 2]</code>、<code>[2, 1, 1]</code>、<code>[2, 1, 2]</code>、<code>[2, 2, 1]</code>、<code>[2, 2, 2]</code> 和 <code>[2, 3, 2]</code>。因此，答案为 9。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：动态规划

<!-- thinking:start -->

> **思考**
>
> $n$ 达到 $10^5$，每个位置最多有 $100$ 种替换，枚举全部填法会爆炸。好数组只要求相邻元素差的绝对值不超过 $1$，因此当前选择只依赖前一个位置的取值。
>
> 设 $f[i][j]$ 表示前 $i+1$ 个位置已经填好、且第 $i$ 个位置填成 $j$ 的方案数。第 $0$ 个位置可以填 $[1,\textit{nums}[0]]$ 中的任意值，方案数都是 $1$。
>
> 转移到位置 $i$ 且填 $j$ 时，前一个位置只能是 $j-1$、 $j$ 或 $j+1$，并且这些值必须落在前一个位置的允许范围内。越界的状态保持为 $0$，直接相加即可。
>
> $\textit{nums}[i]\le 100$，状态数约为 $100n$，转移是常数时间，可以接受。最后把最后一个位置所有合法取值的方案数加起来。

<!-- thinking:end -->

我们定义 $f[i][j]$ 表示考虑到第 $i$ 个位置、且该位置填成 $j$ 时的好数组数目。初始时，对 $j=1,\ldots,\textit{nums}[0]$，令 $f[0][j]=1$。

随后从左到右转移。对位置 $i$ 和取值 $j\in[1,\textit{nums}[i]]$，有

$$
f[i][j]=(f[i-1][j-1]+f[i-1][j]+f[i-1][j+1]) \bmod (10^9+7)
$$

其中越界下标对应的状态为 $0$。答案是 $\sum_{j=1}^{\textit{nums}[n-1]} f[n-1][j]$ 再对 $10^9+7$ 取模。

时间复杂度 $O(n\times M)$，空间复杂度 $O(n\times M)$。其中 $n$ 是数组长度，而 $M=\max(\textit{nums})$。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def countGoodArrays(self, nums: list[int]) -> int:
        mod = 10**9 + 7
        mx = max(nums)
        n = len(nums)
        f = [[0] * (mx + 2) for _ in range(n)]
        for j in range(1, nums[0] + 1):
            f[0][j] = 1
        for i in range(1, n):
            for j in range(1, nums[i] + 1):
                f[i][j] = (f[i - 1][j - 1] + f[i - 1][j] + f[i - 1][j + 1]) % mod
        return sum(f[-1][1 : nums[-1] + 1]) % mod
```

#### Java

```java
class Solution {
    public int countGoodArrays(int[] nums) {
        int mod = 1_000_000_007;
        int mx = 0;
        for (int x : nums) mx = Math.max(mx, x);
        int n = nums.length;
        long[][] f = new long[n][mx + 2];
        for (int j = 1; j <= nums[0]; j++) {
            f[0][j] = 1;
        }
        for (int i = 1; i < n; i++) {
            for (int j = 1; j <= nums[i]; j++) {
                f[i][j] = (f[i - 1][j - 1] + f[i - 1][j] + f[i - 1][j + 1]) % mod;
            }
        }
        long ans = 0;
        for (int j = 1; j <= nums[n - 1]; j++) {
            ans = (ans + f[n - 1][j]) % mod;
        }
        return (int) ans;
    }
}
```

#### C++

```cpp
class Solution {
public:
    int countGoodArrays(vector<int>& nums) {
        const long long mod = 1000000007LL;
        int mx = ranges::max(nums);
        int n = nums.size();
        vector<vector<long long>> f(n, vector<long long>(mx + 2, 0));
        for (int j = 1; j <= nums[0]; j++) {
            f[0][j] = 1;
        }
        for (int i = 1; i < n; i++) {
            for (int j = 1; j <= nums[i]; j++) {
                f[i][j] = (f[i - 1][j - 1] + f[i - 1][j] + f[i - 1][j + 1]) % mod;
            }
        }
        long long ans = 0;
        for (int j = 1; j <= nums[n - 1]; j++) {
            ans = (ans + f[n - 1][j]) % mod;
        }
        return (int) ans;
    }
};
```

#### Go

```go
func countGoodArrays(nums []int) int {
	const mod = 1000000007
	mx := slices.Max(nums)
	n := len(nums)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, mx+2)
	}
	for j := 1; j <= nums[0]; j++ {
		f[0][j] = 1
	}
	for i := 1; i < n; i++ {
		for j := 1; j <= nums[i]; j++ {
			f[i][j] = (f[i-1][j-1] + f[i-1][j] + f[i-1][j+1]) % mod
		}
	}
	ans := 0
	for j := 1; j <= nums[n-1]; j++ {
		ans = (ans + f[n-1][j]) % mod
	}
	return ans
}
```

#### TypeScript

```ts
function countGoodArrays(nums: number[]): number {
    const mod = 1000000007;
    const mx = Math.max(...nums);
    const n = nums.length;
    const f: number[][] = Array.from({ length: n }, () => new Array(mx + 2).fill(0));
    for (let j = 1; j <= nums[0]; j++) {
        f[0][j] = 1;
    }
    for (let i = 1; i < n; i++) {
        for (let j = 1; j <= nums[i]; j++) {
            f[i][j] = (f[i - 1][j - 1] + f[i - 1][j] + f[i - 1][j + 1]) % mod;
        }
    }
    let ans = 0;
    for (let j = 1; j <= nums[n - 1]; j++) {
        ans = (ans + f[n - 1][j]) % mod;
    }
    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
