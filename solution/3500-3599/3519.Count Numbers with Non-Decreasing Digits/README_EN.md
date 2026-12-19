---
comments: true
difficulty: Hard
rating: 2246
source: Weekly Contest 445 Q4
tags:
    - Math
    - String
    - Combinatorics
---

<!-- problem:start -->

# [3519. Count Numbers with Non-Decreasing Digits](https://leetcode.com/problems/count-numbers-with-non-decreasing-digits)

[中文文档](/solution/3500-3599/3519.Count%20Numbers%20with%20Non-Decreasing%20Digits/README.md)

## Description

<!-- description:start -->

<p>You are given two integers, <code>l</code> and <code>r</code>, represented as strings, and an integer <code>b</code>. Return the count of integers in the inclusive range <code>[l, r]</code> whose digits are in <strong>non-decreasing</strong> order when represented in base <code>b</code>.</p>

<p>An integer is considered to have <strong>non-decreasing</strong> digits if, when read from left to right (from the most significant digit to the least significant digit), each digit is greater than or equal to the previous one.</p>

<p>Since the answer may be too large, return it <strong>modulo</strong> <code>10<sup>9</sup> + 7</code>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">l = &quot;23&quot;, r = &quot;28&quot;, b = 8</span></p>

<p><strong>Output:</strong> <span class="example-io">3</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The numbers from 23 to 28 in base 8 are: 27, 30, 31, 32, 33, and 34.</li>
	<li>Out of these, 27, 33, and 34 have non-decreasing digits. Hence, the output is 3.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">l = &quot;2&quot;, r = &quot;7&quot;, b = 2</span></p>

<p><strong>Output:</strong> <span class="example-io">2</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The numbers from 2 to 7 in base 2 are: 10, 11, 100, 101, 110, and 111.</li>
	<li>Out of these, 11 and 111 have non-decreasing digits. Hence, the output is 2.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code><font face="monospace">1 &lt;= l.length &lt;= r.length &lt;= 100</font></code></li>
	<li><code>2 &lt;= b &lt;= 10</code></li>
	<li><code>l</code> and <code>r</code> consist only of digits.</li>
	<li>The value represented by <code>l</code> is less than or equal to the value represented by <code>r</code>.</li>
	<li><code>l</code> and <code>r</code> do not contain leading zeros.</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Combinatorics

<!-- thinking:start -->

> **Thinking**
>
> A digit DP on the decimal representation would still have to track the base-$b$ shape, so it is no smaller than counting directly. $b \le 10$ and the decimal length is at most $100$, so the non-decreasing numbers can be counted outright.
>
> In base $b$, a non-decreasing number is a non-decreasing sequence of digits from $1$ to $b-1$. The count of such numbers up to $x$ is a sum of binomial coefficients. The answer is that count at $r$, minus the count at $l$, plus one when $l$ itself is non-decreasing.

<!-- thinking:end -->

In base $b$, a non-decreasing positive integer uses only the digits $1$ through $b-1$, written in non-decreasing order. If the first digit is $d$ and $\textit{rem}$ digits follow, every later digit is at least $d$. There are $k=b-d$ choices, and the number of ways is $c[\textit{rem}+k-1][k-1]$.

$\textit{count}(x)$ first adds every non-decreasing number with fewer digits, then walks the base-$b$ digits of $x$ from high to low. At position $i$ it tries every digit strictly below $\textit{digits}[i]$ and at least the previous digit (or at least $1$ at the first position), and adds the ways to fill the suffix. If $\textit{digits}[i]$ is already below the previous digit, the prefix can never become non-decreasing, so the walk stops. If the number never decreases, $x$ itself is added.

The answer on $[l,r]$ is $\textit{count}(r)-\textit{count}(l)$, plus one when $l$ is non-decreasing, taken modulo $10^9+7$.

The time complexity is $O(L^2)$, and the space complexity is $O(L)$, where $L$ is the decimal length. Converting the integer to base $b$ dominates. The binomial table is constant, and the base-$b$ length is at most $400$.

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
