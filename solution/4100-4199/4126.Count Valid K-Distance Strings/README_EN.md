---
comments: true
difficulty: Medium
rating: 1368
source: Weekly Contest 530 Q2
---

<!-- problem:start -->

# [4126. Count Valid K-Distance Strings](https://leetcode.com/problems/count-valid-k-distance-strings)

[中文文档](/solution/4100-4199/4126.Count%20Valid%20K-Distance%20Strings/README.md)

## Description

<!-- description:start -->

<p>You are given two integers <code>n</code> and <code>k</code>.</p>

<p>A string <code>s</code> of length <code>n</code> consisting of lowercase English letters is <strong>valid</strong> if <code>s[i]</code> and <code>s[i + k]</code> are <strong>different</strong> for every index <code>0 &lt;= i &lt; n - k</code>.</p>
<p>Return the <strong>number</strong> of valid strings of length <code>n</code>, <strong>modulo</strong> <code>10<sup>9</sup> + 7</code>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">n = 3, k = 1</span></p>

<p><strong>Output:</strong> <span class="example-io">16250</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>At index 0, we can have 26 options, from <code>&#39;a&#39;</code> to <code>&#39;z&#39;</code>.</li>
	<li>At index 1, we can have 25 options, from <code>&#39;a&#39;</code> to <code>&#39;z&#39;</code> except the character at index 0.</li>
	<li>At index 2, we can have 25 options, from <code>&#39;a&#39;</code> to <code>&#39;z&#39;</code> except the character at index 1.</li>
	<li>The total number of valid strings is <code>26 * 25 * 25 = 16250</code>.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">n = 3, k = 2</span></p>

<p><strong>Output:</strong> <span class="example-io">16900</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>At index 0, we can have 26 options, from <code>&#39;a&#39;</code> to <code>&#39;z&#39;</code>.</li>
	<li>At index 1, we can have 26 options, from <code>&#39;a&#39;</code> to <code>&#39;z&#39;</code>.</li>
	<li>At index 2, we can have 25 options since it must be different from the character at index 0.</li>
	<li>The total number of valid strings is <code>26 * 26 * 25 = 16900</code>.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt; n</code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Fast Exponentiation

<!-- thinking:start -->

> **Thinking**
>
> $n$ reaches $10^5$, so the strings themselves cannot be listed. Counting position by position still fits: each of the first $k$ positions has $26$ choices, and every later position has $25$ choices because it only has to differ from the character $k$ places earlier. That scan is $O(n)$ and passes the limit.
>
> After the first $k$ positions the factor no longer changes. Multiplying by $25$ once per index adds no new information.
>
> A constraint only joins indices $k$ apart, so the indices split into $k$ independent chains, one for each residue modulo $k$. The first character of a chain has $26$ choices, and every later character on that chain has $25$. There are $k$ chains and $n-k$ later positions, so the answer is $26^k \times 25^{n-k}$.
>
> The result is therefore two modular powers rather than a scan. Compute $26^k$, then $25^{n-k}$, and multiply them modulo $10^9+7$. Python uses the builtin three-argument power. The other languages evaluate the same powers by binary exponentiation.

<!-- thinking:end -->

Modulo $10^9+7$, the number of valid strings is $26^k \times 25^{n-k}$. A constraint of distance $k$ only joins positions whose indices differ by $k$. Positions with the same residue modulo $k$ form a chain, and distinct chains do not affect each other. Since $k<n$, every residue appears at least once, so there are exactly $k$ chains. The first character of a chain may be any letter, which gives $26$ choices. Each later character must differ from the previous character on that chain, which gives $25$ choices. There are $n-k$ positions after those first characters, so the product above is the total.

$26^k$ and $25^{n-k}$ are computed by fast exponentiation. Python calls the builtin three-argument power and gets the value already reduced modulo $10^9+7$. The other languages split the exponent from the low bit: if the lowest bit is $1$, multiply the base into the result, then square the base and shift the exponent right, until the exponent becomes $0$. The two powers are multiplied and reduced modulo $10^9+7$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def countValidStrings(self, n: int, k: int) -> int:
        mod = 10**9 + 7
        return pow(26, k, mod) * pow(25, n - k, mod) % mod
```

#### Java

```java
class Solution {
    private static final int MOD = 1_000_000_007;

    public int countValidStrings(int n, int k) {
        return (int) (pow(26, k) * pow(25, n - k) % MOD);
    }

    private long pow(long x, int n) {
        long res = 1;
        while (n > 0) {
            if ((n & 1) == 1) {
                res = res * x % MOD;
            }
            x = x * x % MOD;
            n >>= 1;
        }
        return res;
    }
}
```

#### C++

```cpp
class Solution {
    static constexpr int MOD = 1'000'000'007;

public:
    int countValidStrings(int n, int k) {
        return (long long) pow(26, k) * pow(25, n - k) % MOD;
    }

    long long pow(long long x, int n) {
        long long res = 1;
        while (n) {
            if (n & 1) {
                res = res * x % MOD;
            }
            x = x * x % MOD;
            n >>= 1;
        }
        return res;
    }
};
```

#### Go

```go
const mod = 1_000_000_007

func countValidStrings(n int, k int) int {
	return pow(26, k) * pow(25, n-k) % mod
}

func pow(x, n int) int {
	res := 1
	for n > 0 {
		if n&1 == 1 {
			res = res * x % mod
		}
		x = x * x % mod
		n >>= 1
	}
	return res
}
```

#### TypeScript

```ts
const MOD = 1_000_000_007n;

function countValidStrings(n: number, k: number): number {
    return Number((pow(26n, k) * pow(25n, n - k)) % MOD);
}

function pow(x: bigint, n: number): bigint {
    let res = 1n;
    while (n > 0) {
        if (n & 1) {
            res = (res * x) % MOD;
        }
        x = (x * x) % MOD;
        n >>= 1;
    }
    return res;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
