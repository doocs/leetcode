---
comments: true
difficulty: 困难
rating: 2246
source: 第 445 场周赛 Q4
tags:
    - 数学
    - 字符串
    - 组合数学
---

<!-- problem:start -->

# [3519. 统计逐位非递减的整数](https://leetcode.cn/problems/count-numbers-with-non-decreasing-digits)

[English Version](/solution/3500-3599/3519.Count%20Numbers%20with%20Non-Decreasing%20Digits/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你两个以字符串形式表示的整数 <code>l</code> 和 <code>r</code>，以及一个整数 <code>b</code>。返回在区间 <code>[l, r]</code> （闭区间）内，以 <code>b</code> 进制表示时，其每一位数字为&nbsp;<strong>非递减&nbsp;</strong>顺序的整数个数。</p>

<p>整数逐位&nbsp;<strong>非递减</strong> 需要满足：当按从左到右（从最高有效位到最低有效位）读取时，每一位数字都大于或等于前一位数字。</p>

<p>由于答案可能非常大，请返回对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = "23", r = "28", b = 8</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从 23 到 28 的数字在 8 进制下为：27、30、31、32、33 和 34。</li>
	<li>其中，27、33 和 34 的数字是非递减的。因此，输出为 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = "2", r = "7", b = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从 2 到 7 的数字在 2 进制下为：10、11、100、101、110 和 111。</li>
	<li>其中，11 和 111 的数字是非递减的。因此，输出为 2。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code><font face="monospace">1 &lt;= l.length &lt;= r.length &lt;= 100</font></code></li>
	<li><code>2 &lt;= b &lt;= 10</code></li>
	<li><code>l</code> 和 <code>r</code> 仅由数字（<code>0-9</code>）组成。</li>
	<li><code>l</code> 表示的值小于或等于 <code>r</code> 表示的值。</li>
	<li><code>l</code> 和 <code>r</code> 不包含前导零。</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：组合计数

<!-- thinking:start -->

> **思考**
>
> 若按十进制做数位 DP，还要同时维护 $b$ 进制下的形态，状态并不比直接计数小。 $b \le 10$，十进制长度不超过 $100$，非递减数可以直接数出来。
>
> 在 $b$ 进制下，非递减数就是把 $1$ 到 $b-1$ 的数字排成不降序列。不超过 $x$ 的个数是若干组合数之和。答案是 $r$ 处的个数减去 $l$ 处的个数， $l$ 本身非递减时再加 $1$。

<!-- thinking:end -->

在 $b$ 进制下，非递减的正整数只用数字 $1$ 到 $b-1$，并且从高位到低位不下降。最高位是 $d$、后面还有 $\textit{rem}$ 位时，每一位都不小于 $d$，可选数字有 $k=b-d$ 种，方案数是 $c[\textit{rem}+k-1][k-1]$。

$\textit{count}(x)$ 先把位数更短的非递减数全部加上，再顺着 $x$ 的 $b$ 进制从高位走到低位。第 $i$ 位尝试每一个严格小于 $\textit{digits}[i]$、且不小于上一位（首位则不小于 $1$）的数字，并加上对应后缀的方案数。若 $\textit{digits}[i]$ 已经小于上一位，这条前缀不可能再变回非递减，停止。若一直没有下降，最后把 $x$ 本身加上。

区间 $[l,r]$ 的答案是 $\textit{count}(r)-\textit{count}(l)$， $l$ 本身非递减时再加 $1$，然后对 $10^9+7$ 取模。

时间复杂度 $O(L^2)$，空间复杂度 $O(L)$。其中 $L$ 是十进制长度。把大整数换成 $b$ 进制决定了时间，组合数表是常数， $b$ 进制长度不超过 $400$。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def countNumbers(self, l: str, r: str, b: int) -> int:
        MOD = 1_000_000_007

        c = [[0] * 12 for _ in range(405)]
        for i in range(401):
            c[i][0] = 1
            for j in range(1, min(i, 11) + 1):
                c[i][j] = (c[i - 1][j - 1] + c[i - 1][j]) % MOD

        def to_base_b(s: str) -> list[int]:
            val = int(s)
            res = []
            while val > 0:
                res.append(val % b)
                val //= b
            return res[::-1]

        def count_valid_up_to(digits: list[int]) -> int:
            m = len(digits)
            ans = 0

            for length in range(1, m):
                for d in range(1, b):
                    rem = length - 1
                    k = b - d
                    ans = (ans + c[rem + k - 1][k - 1]) % MOD

            for i in range(m):
                low = 1 if i == 0 else digits[i - 1]
                high = digits[i] - 1
                for d in range(low, high + 1):
                    rem = m - 1 - i
                    k = b - d
                    ans = (ans + c[rem + k - 1][k - 1]) % MOD

                if i > 0 and digits[i] < digits[i - 1]:
                    break
                if i == m - 1:
                    ans = (ans + 1) % MOD

            return ans

        def is_valid(digits: list[int]) -> bool:
            return all(digits[i] >= digits[i - 1] for i in range(1, len(digits)))

        dl = to_base_b(l)
        dr = to_base_b(r)

        right = count_valid_up_to(dr)
        left = count_valid_up_to(dl)
        valid_left = 1 if is_valid(dl) else 0

        return (right - left + valid_left + MOD) % MOD
```

#### Java

```java
class Solution {
    private static final int MOD = 1_000_000_007;
    private final int[][] c = new int[405][12];

    private void initComb() {
        for (int i = 0; i <= 400; i++) {
            c[i][0] = 1;
            for (int j = 1; j <= Math.min(i, 11); j++) {
                c[i][j] = (c[i - 1][j - 1] + c[i - 1][j]) % MOD;
            }
        }
    }

    private int[] toBaseB(String s, int b) {
        int n = s.length();
        int[] num = new int[n];
        for (int i = 0; i < n; i++) num[i] = s.charAt(i) - '0';

        int[] temp = new int[400];
        int size = 0;
        int start = 0;

        while (start < n) {
            int rem = 0;
            for (int i = start; i < n; i++) {
                int cur = rem * 10 + num[i];
                num[i] = cur / b;
                rem = cur % b;
            }
            temp[size++] = rem;
            while (start < n && num[start] == 0) start++;
        }

        int[] res = new int[size];
        for (int i = 0; i < size; i++) {
            res[i] = temp[size - 1 - i];
        }
        return res;
    }

    private int countValidUpTo(int[] digits, int b) {
        int m = digits.length;
        long ans = 0;

        for (int length = 1; length < m; length++) {
            for (int d = 1; d < b; d++) {
                int rem = length - 1;
                int k = b - d;
                ans = (ans + c[rem + k - 1][k - 1]) % MOD;
            }
        }

        for (int i = 0; i < m; i++) {
            int low = (i == 0) ? 1 : digits[i - 1];
            int high = digits[i] - 1;
            for (int d = low; d <= high; d++) {
                int rem = m - 1 - i;
                int k = b - d;
                ans = (ans + c[rem + k - 1][k - 1]) % MOD;
            }
            if (i > 0 && digits[i] < digits[i - 1]) {
                break;
            }
            if (i == m - 1) {
                ans = (ans + 1) % MOD;
            }
        }

        return (int) ans;
    }

    private boolean isValid(int[] digits) {
        for (int i = 1; i < digits.length; i++) {
            if (digits[i] < digits[i - 1]) return false;
        }
        return true;
    }

    public int countNumbers(String l, String r, int b) {
        initComb();

        int[] dl = toBaseB(l, b);
        int[] dr = toBaseB(r, b);

        int right = countValidUpTo(dr, b);
        int left = countValidUpTo(dl, b);
        int validLeft = isValid(dl) ? 1 : 0;

        return (int) (((long) right - left + validLeft + MOD) % MOD);
    }
}
```

#### C++

```cpp
class Solution {
    static const int MOD = 1e9 + 7;
    int c[405][12];

    void initComb() {
        for (int i = 0; i <= 400; ++i) {
            c[i][0] = 1;
            for (int j = 1; j <= min(i, 11); ++j) {
                c[i][j] = (c[i - 1][j - 1] + c[i - 1][j]) % MOD;
            }
        }
    }

    vector<int> toBaseB(const string& s, int b) {
        vector<int> num;
        num.reserve(s.size());
        for (char c : s) num.push_back(c - '0');

        vector<int> res;
        int start = 0, n = num.size();
        while (start < n) {
            int rem = 0;
            for (int i = start; i < n; ++i) {
                int cur = rem * 10 + num[i];
                num[i] = cur / b;
                rem = cur % b;
            }
            res.push_back(rem);
            while (start < n && num[start] == 0) start++;
        }
        reverse(res.begin(), res.end());
        return res;
    }

    int countValidUpTo(const vector<int>& digits, int b) {
        int m = digits.size();
        long long ans = 0;

        for (int length = 1; length < m; ++length) {
            for (int d = 1; d < b; ++d) {
                int rem = length - 1;
                int k = b - d;
                ans = (ans + c[rem + k - 1][k - 1]) % MOD;
            }
        }

        for (int i = 0; i < m; ++i) {
            int low = (i == 0) ? 1 : digits[i - 1];
            int high = digits[i] - 1;
            for (int d = low; d <= high; ++d) {
                int rem = m - 1 - i;
                int k = b - d;
                ans = (ans + c[rem + k - 1][k - 1]) % MOD;
            }
            if (i > 0 && digits[i] < digits[i - 1]) {
                break;
            }
            if (i == m - 1) {
                ans = (ans + 1) % MOD;
            }
        }

        return ans;
    }

    bool isValid(const vector<int>& digits) {
        for (size_t i = 1; i < digits.size(); ++i) {
            if (digits[i] < digits[i - 1]) return false;
        }
        return true;
    }

public:
    int countNumbers(string l, string r, int b) {
        initComb();

        vector<int> dl = toBaseB(l, b);
        vector<int> dr = toBaseB(r, b);

        int right = countValidUpTo(dr, b);
        int left = countValidUpTo(dl, b);
        int validLeft = isValid(dl) ? 1 : 0;

        return (right - left + validLeft + MOD) % MOD;
    }
};
```

#### Go

```go
func countNumbers(l string, r string, b int) int {
	const MOD = 1_000_000_007

	c := make([][12]int, 405)
	for i := 0; i <= 400; i++ {
		c[i][0] = 1
		limit := i
		if limit > 11 {
			limit = 11
		}
		for j := 1; j <= limit; j++ {
			c[i][j] = (c[i-1][j-1] + c[i-1][j]) % MOD
		}
	}

	toBaseB := func(s string) []int {
		n := len(s)
		num := make([]int, n)
		for i := 0; i < n; i++ {
			num[i] = int(s[i] - '0')
		}

		res := make([]int, 0, 350)
		start := 0
		for start < n {
			rem := 0
			for i := start; i < n; i++ {
				cur := rem*10 + num[i]
				num[i] = cur / b
				rem = cur % b
			}
			res = append(res, rem)
			for start < n && num[start] == 0 {
				start++
			}
		}

		for i, j := 0, len(res)-1; i < j; i, j = i+1, j-1 {
			res[i], res[j] = res[j], res[i]
		}
		return res
	}

	countValidUpTo := func(digits []int) int {
		m := len(digits)
		ans := 0

		for length := 1; length < m; length++ {
			for d := 1; d < b; d++ {
				rem := length - 1
				k := b - d
				ans = (ans + c[rem+k-1][k-1]) % MOD
			}
		}

		for i := 0; i < m; i++ {
			low := 1
			if i > 0 {
				low = digits[i-1]
			}
			high := digits[i] - 1
			for d := low; d <= high; d++ {
				rem := m - 1 - i
				k := b - d
				ans = (ans + c[rem+k-1][k-1]) % MOD
			}
			if i > 0 && digits[i] < digits[i-1] {
				break
			}
			if i == m-1 {
				ans = (ans + 1) % MOD
			}
		}

		return ans
	}

	isValid := func(digits []int) bool {
		for i := 1; i < len(digits); i++ {
			if digits[i] < digits[i-1] {
				return false
			}
		}
		return true
	}

	dl := toBaseB(l)
	dr := toBaseB(r)

	right := countValidUpTo(dr)
	left := countValidUpTo(dl)
	validLeft := 0
	if isValid(dl) {
		validLeft = 1
	}

	return (right - left + validLeft + MOD) % MOD
}
```

#### TypeScript

```ts
function countNumbers(l: string, r: string, b: number): number {
    const MOD = 1_000_000_007;

    const c: Int32Array[] = Array.from({ length: 405 }, () => new Int32Array(12));
    for (let i = 0; i <= 400; i++) {
        c[i][0] = 1;
        const limit = Math.min(i, 11);
        for (let j = 1; j <= limit; j++) {
            c[i][j] = (c[i - 1][j - 1] + c[i - 1][j]) % MOD;
        }
    }

    function toBaseB(s: string): number[] {
        let val = BigInt(s);
        const bigB = BigInt(b);
        const res: number[] = [];
        while (val > 0n) {
            res.push(Number(val % bigB));
            val /= bigB;
        }
        res.reverse();
        return res;
    }

    function countValidUpTo(digits: number[]): number {
        const m = digits.length;
        let ans = 0;

        for (let length = 1; length < m; length++) {
            for (let d = 1; d < b; d++) {
                const rem = length - 1;
                const k = b - d;
                ans = (ans + c[rem + k - 1][k - 1]) % MOD;
            }
        }

        for (let i = 0; i < m; i++) {
            const low = i === 0 ? 1 : digits[i - 1];
            const high = digits[i] - 1;
            for (let d = low; d <= high; d++) {
                const rem = m - 1 - i;
                const k = b - d;
                ans = (ans + c[rem + k - 1][k - 1]) % MOD;
            }
            if (i > 0 && digits[i] < digits[i - 1]) {
                break;
            }
            if (i === m - 1) {
                ans = (ans + 1) % MOD;
            }
        }

        return ans;
    }

    function isValid(digits: number[]): boolean {
        for (let i = 1; i < digits.length; i++) {
            if (digits[i] < digits[i - 1]) return false;
        }
        return true;
    }

    const dl = toBaseB(l);
    const dr = toBaseB(r);

    const right = countValidUpTo(dr);
    const left = countValidUpTo(dl);
    const validLeft = isValid(dl) ? 1 : 0;

    return (right - left + validLeft + MOD) % MOD;
}
```

#### JavaScript

```js
/**
 * @param {string} l
 * @param {string} r
 * @param {number} b
 * @return {number}
 */
var countNumbers = function (l, r, b) {
    const MOD = 1000000007;

    const c = Array.from({ length: 405 }, () => new Int32Array(12));
    for (let i = 0; i <= 400; i++) {
        c[i][0] = 1;
        const limit = Math.min(i, 11);
        for (let j = 1; j <= limit; j++) {
            c[i][j] = (c[i - 1][j - 1] + c[i - 1][j]) % MOD;
        }
    }

    function toBaseB(s) {
        let val = BigInt(s);
        const bigB = BigInt(b);
        const res = [];
        while (val > 0n) {
            res.push(Number(val % bigB));
            val /= bigB;
        }
        res.reverse();
        return res;
    }

    function countValidUpTo(digits) {
        const m = digits.length;
        let ans = 0;

        for (let length = 1; length < m; length++) {
            for (let d = 1; d < b; d++) {
                const rem = length - 1;
                const k = b - d;
                ans = (ans + c[rem + k - 1][k - 1]) % MOD;
            }
        }

        for (let i = 0; i < m; i++) {
            const low = i === 0 ? 1 : digits[i - 1];
            const high = digits[i] - 1;
            for (let d = low; d <= high; d++) {
                const rem = m - 1 - i;
                const k = b - d;
                ans = (ans + c[rem + k - 1][k - 1]) % MOD;
            }
            if (i > 0 && digits[i] < digits[i - 1]) {
                break;
            }
            if (i === m - 1) {
                ans = (ans + 1) % MOD;
            }
        }

        return ans;
    }

    function isValid(digits) {
        for (let i = 1; i < digits.length; i++) {
            if (digits[i] < digits[i - 1]) return false;
        }
        return true;
    }

    const dl = toBaseB(l);
    const dr = toBaseB(r);

    const right = countValidUpTo(dr);
    const left = countValidUpTo(dl);
    const validLeft = isValid(dl) ? 1 : 0;

    return (right - left + validLeft + MOD) % MOD;
};
```

#### C#

```cs
public class Solution {
    private const int MOD = 1_000_000_007;
    private readonly int[,] c = new int[405, 12];

    private void InitComb() {
        for (int i = 0; i <= 400; i++) {
            c[i, 0] = 1;
            for (int j = 1; j <= Math.Min(i, 11); j++) {
                c[i, j] = (c[i - 1, j - 1] + c[i - 1, j]) % MOD;
            }
        }
    }

    private int[] ToBaseB(string s, int b) {
        int n = s.Length;
        int[] num = new int[n];
        for (int i = 0; i < n; i++) num[i] = s[i] - '0';

        List<int> res = new List<int>();
        int start = 0;

        while (start < n) {
            int rem = 0;
            for (int i = start; i < n; i++) {
                int cur = rem * 10 + num[i];
                num[i] = cur / b;
                rem = cur % b;
            }
            res.Add(rem);
            while (start < n && num[start] == 0) start++;
        }

        res.Reverse();
        return res.ToArray();
    }

    private int CountValidUpTo(int[] digits, int b) {
        int m = digits.Length;
        long ans = 0;

        for (int length = 1; length < m; length++) {
            for (int d = 1; d < b; d++) {
                int rem = length - 1;
                int k = b - d;
                ans = (ans + c[rem + k - 1, k - 1]) % MOD;
            }
        }

        for (int i = 0; i < m; i++) {
            int low = (i == 0) ? 1 : digits[i - 1];
            int high = digits[i] - 1;
            for (int d = low; d <= high; d++) {
                int rem = m - 1 - i;
                int k = b - d;
                ans = (ans + c[rem + k - 1, k - 1]) % MOD;
            }
            if (i > 0 && digits[i] < digits[i - 1]) {
                break;
            }
            if (i == m - 1) {
                ans = (ans + 1) % MOD;
            }
        }

        return (int)ans;
    }

    private bool IsValid(int[] digits) {
        for (int i = 1; i < digits.Length; i++) {
            if (digits[i] < digits[i - 1]) return false;
        }
        return true;
    }

    public int CountNumbers(string l, string r, int b) {
        InitComb();

        int[] dl = ToBaseB(l, b);
        int[] dr = ToBaseB(r, b);

        int right = CountValidUpTo(dr, b);
        int left = CountValidUpTo(dl, b);
        int validLeft = IsValid(dl) ? 1 : 0;

        return (int)(((long)right - left + validLeft + MOD) % MOD);
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
