---
comments: true
difficulty: 中等
rating: 1725
source: 第 532 场周赛 Q3
---

<!-- problem:start -->

# [4141. 质数差的最长子序列 II](https://leetcode.cn/problems/longest-subsequence-with-prime-differences-ii)

[English Version](/solution/4100-4199/4141.Longest%20Subsequence%20With%20Prime%20Differences%20II/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果 <code>nums</code> 的一个&nbsp;<strong>子序列&nbsp;</strong>中每一对&nbsp;<strong>相邻&nbsp;</strong>元素之间的&nbsp;<strong>绝对&nbsp;</strong>差值都是一个&nbsp;<strong>质数 </strong>，那么称它为 <strong>好的&nbsp;</strong>。</p>

<p>换句话说，如果一个子序列是 <code>[nums[i<sub>1</sub>], nums[i<sub>2</sub>], ..., nums[i<sub>k</sub>]]</code>，其中 <code>i<sub>1</sub> &lt; i<sub>2</sub> &lt; ... &lt; i<sub>k</sub></code>，那么对于每个 <code>2 &lt;= j &lt;= k</code>，<code>abs(nums[i<sub>j</sub>] - nums[i<sub>j-1</sub>])</code> 必须是质数。</p>

<p>仅包含单个元素的子序列总是被认为是好子序列。</p>

<p>返回 <code>nums</code> 的&nbsp;<strong>最长好子序列&nbsp;</strong>的长度。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><strong>子序列&nbsp;</strong>是指从另一个数组中删除一些或不删除元素，且不改变其余元素顺序而衍生出来的数组。</li>
	<li><strong>质数&nbsp;</strong>是指大于 1 的自然数，且只有 1 和它自身两个因数。</li>
	<li>这里，<code>abs(x - y)</code> 表示 <code>x</code> 与 <code>y</code> 之间的绝对差值。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,6,10]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums</code> 的最长好子序列之一是 <code>[1, 4, 6]</code>。</li>
	<li>相邻元素之间的绝对差值分别为 <code>abs(4 - 1) = 3</code> 和 <code>abs(6 - 4) = 2</code>。3 和 2 都是质数。</li>
	<li>因此，答案为 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,10,9,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums</code> 的最长好子序列之一是 <code>[1, 4, 9, 6]</code>。</li>
	<li>相邻元素之间的绝对差值分别为 <code>abs(4 - 1) = 3</code>、<code>abs(9 - 4) = 5</code> 和 <code>abs(6 - 9) = 3</code>。它们全部都是质数。</li>
	<li>因此，答案为 4。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>7</sup></code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：动态规划 + 埃氏筛

<!-- thinking:start -->

> **思考**
>
> $n$ 达到 $1000$，对每个结尾枚举全部前驱是 $O(n^2)$，可以接受。若每次再试除判断质数，会多出一个随差值变化的因子。
>
> 相邻元素的绝对差才需要是质数，而这个差不超过 $10^7$。先用埃氏筛把范围内的质数标出来，之后每次判断是 $O(1)$。
>
> $f[i]$ 表示以位置 $i$ 结尾的最长好子序列。枚举 $j<i$，差为质数时用 $f[j]+1$ 更新。单元素长度是 $1$，答案取所有 $f[i]$ 的最大值。
>
> 筛只做一次，动态规划按位置从左到右填表，前驱都已经算完。

<!-- thinking:end -->

用埃氏筛预处理 $[0,10^7]$ 内的质数。任意两个不超过 $10^7$ 的数，绝对差不超过 $10^7-1$，落在筛的范围内。

$f[i]$ 表示以位置 $i$ 结尾的最长好子序列长度，初始为 $1$。从左到右枚举 $i$，再枚举 $j<i$。若 $|\textit{nums}[i]-\textit{nums}[j]|$ 是质数，则用 $f[j]+1$ 更新 $f[i]$，并记录全局最大值。

时间复杂度 $O(n^2+M\log\log M)$，空间复杂度 $O(n+M)$。其中 $n$ 是数组长度， $M=10^7$。

<!-- tabs:start -->

#### Python3

```python
mx = 10**7 + 1
is_prime = [False] * 2 + [True] * (mx - 2)
for i in range(2, isqrt(mx) + 1):
    if is_prime[i]:
        for j in range(i * i, mx, i):
            is_prime[j] = False


class Solution:
    def longestGoodSubsequence(self, nums: list[int]) -> int:
        n = len(nums)
        f = [1] * n
        ans = 1
        for i, x in enumerate(nums):
            for j, y in enumerate(nums[:i]):
                if is_prime[abs(x - y)]:
                    f[i] = max(f[i], f[j] + 1)
                    ans = max(ans, f[i])
        return ans
```

#### Java

```java
class Solution {
    private static final int MX = 10_000_001;
    private static final boolean[] IS_PRIME = new boolean[MX];

    static {
        Arrays.fill(IS_PRIME, true);
        IS_PRIME[0] = IS_PRIME[1] = false;
        for (int i = 2; (long) i * i < MX; i++) {
            if (IS_PRIME[i]) {
                for (int j = i * i; j < MX; j += i) {
                    IS_PRIME[j] = false;
                }
            }
        }
    }

    public int longestGoodSubsequence(int[] nums) {
        int n = nums.length;
        int[] f = new int[n];
        Arrays.fill(f, 1);
        int ans = 1;
        for (int i = 0; i < n; i++) {
            int x = nums[i];
            for (int j = 0; j < i; j++) {
                if (IS_PRIME[Math.abs(x - nums[j])]) {
                    f[i] = Math.max(f[i], f[j] + 1);
                    ans = Math.max(ans, f[i]);
                }
            }
        }
        return ans;
    }
}
```

#### C++

```cpp
#include <cmath>
#include <algorithm>
using namespace std;

constexpr int MX = 10'000'001;
bool is_prime[MX];

auto init = [] {
    for (int i = 0; i < MX; i++) is_prime[i] = true;
    is_prime[0] = is_prime[1] = false;
    for (int i = 2; (long long)i * i < MX; i++) {
        if (is_prime[i]) {
            for (int j = i * i; j < MX; j += i) {
                is_prime[j] = false;
            }
        }
    }
    return 0;
}();

class Solution {
public:
    int longestGoodSubsequence(vector<int>& nums) {
        int n = nums.size();
        int f[100005];
        for (int i = 0; i < n; i++) f[i] = 1;
        int ans = 1;
        for (int i = 0; i < n; i++) {
            int x = nums[i];
            for (int j = 0; j < i; j++) {
                if (is_prime[abs(x - nums[j])]) {
                    f[i] = max(f[i], f[j] + 1);
                    ans = max(ans, f[i]);
                }
            }
        }
        return ans;
    }
};
```

#### Go

```go
const mx = 10_000_001

var isPrime [mx]bool

func init() {
	for i := 2; i < mx; i++ {
		isPrime[i] = true
	}
	for i := 2; i*i < mx; i++ {
		if isPrime[i] {
			for j := i * i; j < mx; j += i {
				isPrime[j] = false
			}
		}
	}
}

func longestGoodSubsequence(nums []int) int {
	n := len(nums)
	f := make([]int, n)
	for i := range f {
		f[i] = 1
	}
	ans := 1
	for i, x := range nums {
		for j := range i {
			d := x - nums[j]
			if d < 0 {
				d = -d
			}
			if isPrime[d] {
				f[i] = max(f[i], f[j]+1)
				ans = max(ans, f[i])
			}
		}
	}
	return ans
}
```

#### TypeScript

```ts
const MX = 10_000_001;

const isPrime: boolean[] = (() => {
    const p = new Array<boolean>(MX).fill(true);
    p[0] = p[1] = false;
    for (let i = 2; i * i < MX; i++) {
        if (p[i]) {
            for (let j = i * i; j < MX; j += i) {
                p[j] = false;
            }
        }
    }
    return p;
})();

function longestGoodSubsequence(nums: number[]): number {
    const n = nums.length;
    const f: number[] = new Array<number>(n).fill(1);
    let ans = 1;
    for (const [i, x] of nums.entries()) {
        for (let j = 0; j < i; j++) {
            if (isPrime[Math.abs(x - nums[j])]) {
                f[i] = Math.max(f[i], f[j] + 1);
                ans = Math.max(ans, f[i]);
            }
        }
    }
    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
