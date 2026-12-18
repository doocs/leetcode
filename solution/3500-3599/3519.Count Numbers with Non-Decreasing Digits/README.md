---
comments: true
difficulty: 困难
rating: 2246
source: 第 445 场周赛 Q4
tags:
    - 数学
    - 字符串
    - 动态规划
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

### 方法一

<!-- thinking:start -->

> **思考**
>
> $l$、 $r$ 长达 $100$ 位，不能枚举区间内每个数。所求为 $b$ 进制下数位非降的个数，可转化为 $f(r) - f(l-1)$。
>
> $f(x)$ 用数位 DP 计算：从高到低填写，当前位不小于上一位，并处理是否贴上界。模 $10^9+7$ 即可。

<!-- thinking:end -->

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def countNumbers(self, l: str, r: str, b: int) -> int:
        MOD = 1_000_000_007

        C = [[0] * 12 for _ in range(405)]
        for i in range(401):
            C[i][0] = 1
            for j in range(1, min(i, 11) + 1):
                C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD

        def to_base_b(s: str) -> list[int]:
            val = int(s)
            res = []
            while val > 0:
                res.append(val % b)
                val //= b
            return res[::-1]

        def count_valid_up_to(X: list[int]) -> int:
            m = len(X)
            ans = 0

            for L in range(1, m):
                for d in range(1, b):
                    rem = L - 1
                    k = b - d
                    ans = (ans + C[rem + k - 1][k - 1]) % MOD

            for i in range(m):
                low = 1 if i == 0 else X[i - 1]
                high = X[i] - 1
                for d in range(low, high + 1):
                    rem = m - 1 - i
                    k = b - d
                    ans = (ans + C[rem + k - 1][k - 1]) % MOD

                if i > 0 and X[i] < X[i - 1]:
                    break
                if i == m - 1:
                    ans = (ans + 1) % MOD

            return ans

        def is_valid(X: list[int]) -> bool:
            return all(X[i] >= X[i - 1] for i in range(1, len(X)))

        dl = to_base_b(l)
        dr = to_base_b(r)

        right = count_valid_up_to(dr)
        left = count_valid_up_to(dl)
        valid_l = 1 if is_valid(dl) else 0

        return (right - left + valid_l + MOD) % MOD
```

#### Java

```java
class Solution {
    private static final int MOD = 1_000_000_007;
    private final int[][] C = new int[405][12];

    private void initComb() {
        for (int i = 0; i <= 400; i++) {
            C[i][0] = 1;
            for (int j = 1; j <= Math.min(i, 11); j++) {
                C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD;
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

    private int countValidUpTo(int[] X, int b) {
        int m = X.length;
        long ans = 0;

        for (int L = 1; L < m; L++) {
            for (int d = 1; d < b; d++) {
                int rem = L - 1;
                int k = b - d;
                ans = (ans + C[rem + k - 1][k - 1]) % MOD;
            }
        }

        for (int i = 0; i < m; i++) {
            int low = (i == 0) ? 1 : X[i - 1];
            int high = X[i] - 1;
            for (int d = low; d <= high; d++) {
                int rem = m - 1 - i;
                int k = b - d;
                ans = (ans + C[rem + k - 1][k - 1]) % MOD;
            }
            if (i > 0 && X[i] < X[i - 1]) {
                break;
            }
            if (i == m - 1) {
                ans = (ans + 1) % MOD;
            }
        }

        return (int) ans;
    }

    private boolean isValid(int[] X) {
        for (int i = 1; i < X.length; i++) {
            if (X[i] < X[i - 1]) return false;
        }
        return true;
    }

    public int countNumbers(String l, String r, int b) {
        initComb();

        int[] dl = toBaseB(l, b);
        int[] dr = toBaseB(r, b);

        int right = countValidUpTo(dr, b);
        int left = countValidUpTo(dl, b);
        int validL = isValid(dl) ? 1 : 0;

        return (int) (((long) right - left + validL + MOD) % MOD);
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
    static const int MOD = 1e9 + 7;
    int C[405][12];

    void initComb() {
        for (int i = 0; i <= 400; ++i) {
            C[i][0] = 1;
            for (int j = 1; j <= min(i, 11); ++j) {
                C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD;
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

    int countValidUpTo(const vector<int>& X, int b) {
        int m = X.size();
        long long ans = 0;

        for (int L = 1; L < m; ++L) {
            for (int d = 1; d < b; ++d) {
                int rem = L - 1;
                int k = b - d;
                ans = (ans + C[rem + k - 1][k - 1]) % MOD;
            }
        }

        for (int i = 0; i < m; ++i) {
            int low = (i == 0) ? 1 : X[i - 1];
            int high = X[i] - 1;
            for (int d = low; d <= high; ++d) {
                int rem = m - 1 - i;
                int k = b - d;
                ans = (ans + C[rem + k - 1][k - 1]) % MOD;
            }
            if (i > 0 && X[i] < X[i - 1]) {
                break;
            }
            if (i == m - 1) {
                ans = (ans + 1) % MOD;
            }
        }

        return ans;
    }

    bool isValid(const vector<int>& X) {
        for (size_t i = 1; i < X.size(); ++i) {
            if (X[i] < X[i - 1]) return false;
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
        int validL = isValid(dl) ? 1 : 0;

        return (right - left + validL + MOD) % MOD;
    }
};
```

#### Go

```go
func countNumbers(l string, r string, b int) int {
    const MOD = 1_000_000_007

    C := make([][12]int, 405)
    for i := 0; i <= 400; i++ {
        C[i][0] = 1
        limit := i
        if limit > 11 {
            limit = 11
        }
        for j := 1; j <= limit; j++ {
            C[i][j] = (C[i-1][j-1] + C[i-1][j]) % MOD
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

    countValidUpTo := func(X []int) int {
        m := len(X)
        ans := 0

        for L := 1; L < m; L++ {
            for d := 1; d < b; d++ {
                rem := L - 1
                k := b - d
                ans = (ans + C[rem+k-1][k-1]) % MOD
            }
        }

        for i := 0; i < m; i++ {
            low := 1
            if i > 0 {
                low = X[i-1]
            }
            high := X[i] - 1
            for d := low; d <= high; d++ {
                rem := m - 1 - i
                k := b - d
                ans = (ans + C[rem+k-1][k-1]) % MOD
            }
            if i > 0 && X[i] < X[i-1] {
                break
            }
            if i == m-1 {
                ans = (ans + 1) % MOD
            }
        }

        return ans
    }

    isValid := func(X []int) bool {
        for i := 1; i < len(X); i++ {
            if X[i] < X[i-1] {
                return false
            }
        }
        return true
    }

    dl := toBaseB(l)
    dr := toBaseB(r)

    right := countValidUpTo(dr)
    left := countValidUpTo(dl)
    validL := 0
    if isValid(dl) {
        validL = 1
    }

    return (right - left + validL + MOD) % MOD
}
```

#### TypeScript

```ts
function countNumbers(l: string, r: string, b: number): number {
    const MOD = 1_000_000_007;

    const C: Int32Array[] = Array.from({ length: 405 }, () => new Int32Array(12));
    for (let i = 0; i <= 400; i++) {
        C[i][0] = 1;
        const limit = Math.min(i, 11);
        for (let j = 1; j <= limit; j++) {
            C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD;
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

    function countValidUpTo(X: number[]): number {
        const m = X.length;
        let ans = 0;

        for (let L = 1; L < m; L++) {
            for (let d = 1; d < b; d++) {
                const rem = L - 1;
                const k = b - d;
                ans = (ans + C[rem + k - 1][k - 1]) % MOD;
            }
        }

        for (let i = 0; i < m; i++) {
            const low = i === 0 ? 1 : X[i - 1];
            const high = X[i] - 1;
            for (let d = low; d <= high; d++) {
                const rem = m - 1 - i;
                const k = b - d;
                ans = (ans + C[rem + k - 1][k - 1]) % MOD;
            }
            if (i > 0 && X[i] < X[i - 1]) {
                break;
            }
            if (i === m - 1) {
                ans = (ans + 1) % MOD;
            }
        }

        return ans;
    }

    function isValid(X: number[]): boolean {
        for (let i = 1; i < X.length; i++) {
            if (X[i] < X[i - 1]) return false;
        }
        return true;
    }

    const dl = toBaseB(l);
    const dr = toBaseB(r);

    const right = countValidUpTo(dr);
    const left = countValidUpTo(dl);
    const validL = isValid(dl) ? 1 : 0;

    return (right - left + validL + MOD) % MOD;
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

    const C = Array.from({ length: 405 }, () => new Int32Array(12));
    for (let i = 0; i <= 400; i++) {
        C[i][0] = 1;
        const limit = Math.min(i, 11);
        for (let j = 1; j <= limit; j++) {
            C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD;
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

    function countValidUpTo(X) {
        const m = X.length;
        let ans = 0;

        for (let L = 1; L < m; L++) {
            for (let d = 1; d < b; d++) {
                const rem = L - 1;
                const k = b - d;
                ans = (ans + C[rem + k - 1][k - 1]) % MOD;
            }
        }

        for (let i = 0; i < m; i++) {
            const low = i === 0 ? 1 : X[i - 1];
            const high = X[i] - 1;
            for (let d = low; d <= high; d++) {
                const rem = m - 1 - i;
                const k = b - d;
                ans = (ans + C[rem + k - 1][k - 1]) % MOD;
            }
            if (i > 0 && X[i] < X[i - 1]) {
                break;
            }
            if (i === m - 1) {
                ans = (ans + 1) % MOD;
            }
        }

        return ans;
    }

    function isValid(X) {
        for (let i = 1; i < X.length; i++) {
            if (X[i] < X[i - 1]) return false;
        }
        return true;
    }

    const dl = toBaseB(l);
    const dr = toBaseB(r);

    const right = countValidUpTo(dr);
    const left = countValidUpTo(dl);
    const validL = isValid(dl) ? 1 : 0;

    return (right - left + validL + MOD) % MOD;
};
```

#### C#

```cs
public class Solution {
    private const int MOD = 1_000_000_007;
    private readonly int[,] C = new int[405, 12];

    private void InitComb() {
        for (int i = 0; i <= 400; i++) {
            C[i, 0] = 1;
            for (int j = 1; j <= Math.Min(i, 11); j++) {
                C[i, j] = (C[i - 1, j - 1] + C[i - 1, j]) % MOD;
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

    private int CountValidUpTo(int[] X, int b) {
        int m = X.Length;
        long ans = 0;

        for (int L = 1; L < m; L++) {
            for (int d = 1; d < b; d++) {
                int rem = L - 1;
                int k = b - d;
                ans = (ans + C[rem + k - 1, k - 1]) % MOD;
            }
        }

        for (int i = 0; i < m; i++) {
            int low = (i == 0) ? 1 : X[i - 1];
            int high = X[i] - 1;
            for (int d = low; d <= high; d++) {
                int rem = m - 1 - i;
                int k = b - d;
                ans = (ans + C[rem + k - 1, k - 1]) % MOD;
            }
            if (i > 0 && X[i] < X[i - 1]) {
                break;
            }
            if (i == m - 1) {
                ans = (ans + 1) % MOD;
            }
        }

        return (int)ans;
    }

    private bool IsValid(int[] X) {
        for (int i = 1; i < X.Length; i++) {
            if (X[i] < X[i - 1]) return false;
        }
        return true;
    }

    public int CountNumbers(string l, string r, int b) {
        InitComb();

        int[] dl = ToBaseB(l, b);
        int[] dr = ToBaseB(r, b);

        int right = CountValidUpTo(dr, b);
        int left = CountValidUpTo(dl, b);
        int validL = IsValid(dl) ? 1 : 0;

        return (int)(((long)right - left + validL + MOD) % MOD);
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
