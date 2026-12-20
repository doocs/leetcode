---
comments: true
difficulty: Medium
rating: 1725
source: Weekly Contest 532 Q3
---

<!-- problem:start -->

# [4141. Longest Subsequence With Prime Differences II](https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii)

[中文文档](/solution/4100-4199/4141.Longest%20Subsequence%20With%20Prime%20Differences%20II/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>nums</code>.</p>

<p>A <strong><span data-keyword="subsequence-array">subsequence</span></strong> of <code>nums</code> is called <strong>good</strong> if the <strong>absolute</strong> difference between every pair of <strong>adjacent</strong> elements in the subsequence is a <strong><span data-keyword="prime-number">prime number</span></strong>.</p>

<p>In other words, if a subsequence is <code>[nums[i<sub>1</sub>], nums[i<sub>2</sub>], ..., nums[i<sub>k</sub>]]</code>, where <code>i<sub>1</sub> &lt; i<sub>2</sub> &lt; ... &lt; i<sub>k</sub></code>, then <code>abs(nums[i<sub>j</sub>] - nums[i<sub>j-1</sub>])</code> must be prime for every <code>2 &lt;= j &lt;= k</code>.</p>

<p>A subsequence consisting of a single element is always considered good.</p>

<p>Return the length of the <strong>longest good subsequence</strong> of <code>nums</code>.</p>

<p><strong>Note:</strong> Here, <code>abs(x - y)</code> represents the absolute difference between <code>x</code> and <code>y</code>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,4,6,10]</span></p>

<p><strong>Output:</strong> <span class="example-io">3</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>One of the longest good subsequences of <code>nums</code> is <code>[1, 4, 6]</code>.</li>
	<li>The absolute differences between adjacent elements are <code>abs(4 - 1) = 3</code> and <code>abs(6 - 4) = 2</code>. Both 3 and 2 are prime numbers.</li>
	<li>Thus, the answer is 3.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,4,10,9,6]</span></p>

<p><strong>Output:</strong> <span class="example-io">4</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>One of the longest good subsequences of <code>nums</code> is <code>[1, 4, 9, 6]</code>.</li>
	<li>The absolute differences between adjacent elements are <code>abs(4 - 1) = 3</code>, <code>abs(9 - 4) = 5</code> and <code>abs(6 - 9) = 3</code>. All of them are prime numbers.</li>
	<li>Thus, the answer is 4.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>7</sup></code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Dynamic Programming + Sieve of Eratosthenes

<!-- thinking:start -->

> **Thinking**
>
> $n$ reaches $1000$, so trying every predecessor of each ending is $O(n^2)$ and fits. Testing primality by trial division on every difference would add another factor that depends on the difference.
>
> Only the absolute difference of adjacent elements needs to be prime, and that difference is at most $10^7$. The sieve of Eratosthenes marks the primes in this range, after which each test is $O(1)$.
>
> $f[i]$ is the longest good subsequence ending at index $i$. For each $j<i$, a prime difference updates it with $f[j]+1$. A single element has length $1$, and the answer is the maximum of every $f[i]$.
>
> The sieve runs once. The table is filled from left to right, so every predecessor is already known.

<!-- thinking:end -->

Use the sieve of Eratosthenes to mark the primes in $[0,10^7]$. The absolute difference of any two values up to $10^7$ is at most $10^7-1$, which lies in that range.

$f[i]$ is the longest good subsequence ending at index $i$, initially $1$. Scan $i$ from left to right, and for each $i$ scan $j<i$. If $|\textit{nums}[i]-\textit{nums}[j]|$ is prime, update $f[i]$ with $f[j]+1$ and keep the global maximum.

The time complexity is $O(n^2+M\log\log M)$, and the space complexity is $O(n+M)$, where $n$ is the length of the array and $M=10^7$.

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
