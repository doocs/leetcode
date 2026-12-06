---
comments: true
difficulty: 中等
rating: 1368
source: 第 530 场周赛 Q2
---

<!-- problem:start -->

# [4126. 统计有效的 K 距离字符串数目](https://leetcode.cn/problems/count-valid-k-distance-strings)

[English Version](/solution/4100-4199/4126.Count%20Valid%20K-Distance%20Strings/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你两个整数 <code>n</code> 和 <code>k</code>。</p>

<p>对于一个由小写英文字母组成、长度为 <code>n</code> 的字符串 <code>s</code>，如果对于每个满足 <code>0 &lt;= i &lt; n - k</code> 的下标 <code>i</code>，<code>s[i]</code> 和 <code>s[i + k]</code> 都 <strong>不同</strong>，则称 <code>s</code> 是 <strong>有效</strong>&nbsp;字符串。</p>

<p>返回长度为 <code>n</code> 的有效字符串的 <strong>数量</strong> 对 <code>10<sup>9</sup> + 7</code> <strong>取模</strong> 的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">16250</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标 0 处可以选择从 <code>'a'</code> 到 <code>'z'</code> 的任意字母，共有 26 种选择。</li>
	<li>下标 1 处可以选择从 <code>'a'</code> 到 <code>'z'</code> 中除下标 0 处字符以外的任意字母，共有 25 种选择。</li>
	<li>下标 2 处可以选择从 <code>'a'</code> 到 <code>'z'</code> 中除下标 1 处字符以外的任意字母，共有 25 种选择。</li>
	<li>有效字符串的总数为 <code>26 * 25 * 25 = 16250</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">16900</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标 0 处可以选择从 <code>'a'</code> 到 <code>'z'</code> 的任意字母，共有 26 种选择。</li>
	<li>下标 1 处可以选择从 <code>'a'</code> 到 <code>'z'</code> 的任意字母，共有 26 种选择。</li>
	<li>下标 2 处的字符必须与下标 0 处的字符不同，因此共有 25 种选择。</li>
	<li>有效字符串的总数为 <code>26 * 26 * 25 = 16900</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt; n</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：快速幂

<!-- thinking:start -->

> **思考**
>
> $n$ 达到 $10^5$，不能枚举字符串。按位置累乘也可以：前 $k$ 个位置各有 $26$ 种选法，之后每个位置只须与下标减 $k$ 的字符不同，各有 $25$ 种选法。这一遍扫描是 $O(n)$，限制内能够通过。
>
> 乘积里真正变化的只有两类因子。从第 $k$ 位起，每一位都是再乘一个 $25$，把它们逐个乘完并没有新的信息。
>
> 约束只连接距离为 $k$ 的下标，所以下标按模 $k$ 分成 $k$ 条互不影响的链。每条链的首字符有 $26$ 种选法，链上其余每个位置有 $25$ 种选法。链的条数是 $k$，其余位置一共 $n-k$ 个，答案就是 $26^k \times 25^{n-k}$。
>
> 因此不必沿下标扫描，答案只由两个幂决定。先算 $26^k$，再算 $25^{n-k}$，最后在模 $10^9+7$ 下相乘。Python 交给内置的三参数幂，其余语言按二进制拆分指数。

<!-- thinking:end -->

我们在模 $10^9+7$ 下计算 $26^k \times 25^{n-k}$。距离为 $k$ 的约束只作用于下标差为 $k$ 的位置，下标模 $k$ 相同的位置连成一条链，不同链互不影响。由于 $k<n$，每个余数都至少出现一次，这样的链恰有 $k$ 条。一条链的第一个字符可以任选，有 $26$ 种选法；其后每个字符都不能与链上前一个字符相同，有 $25$ 种选法。首字符以外的位置共有 $n-k$ 个，因此总数就是上述乘积。

$26^k$ 与 $25^{n-k}$ 用快速幂计算。Python 调用三个参数的内置幂，直接得到取模后的结果。其余语言把指数从低位拆开：当前最低位为 $1$ 时把底数乘进结果，然后底数自乘，指数右移一位，直到指数变为 $0$。两个幂相乘后再对 $10^9+7$ 取模。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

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
