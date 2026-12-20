---
comments: true
difficulty: Hard
rating: 1989
source: Weekly Contest 532 Q4
---

<!-- problem:start -->

# [4142. Smallest Balanced Split Queries](https://leetcode.com/problems/smallest-balanced-split-queries)

[中文文档](/solution/4100-4199/4142.Smallest%20Balanced%20Split%20Queries/README.md)

## Description

<!-- description:start -->

<p>You are given a string <code>s</code> of length <code>n</code> consisting of lowercase English letters, and an array of strings <code>queries</code>, where <code>queries[j] = &quot;c<sub>j</sub>d<sub>j</sub>&quot;</code> is a string of two characters with <code>c<sub>j</sub> &lt;= d<sub>j</sub></code>.</p>

<p>For a query <code>queries[j]</code>, only letters that fall in the range from <code>c<sub>j</sub></code> to <code>d<sub>j</sub></code> <strong>inclusive</strong> are counted. Every other letter of <code>s</code> is <strong>ignored</strong>.</p>

<p>An index <code>i</code>, where <code>0 &lt;= i &lt; n - 1</code>, is a <strong>balanced split</strong> for that query if the number of <strong>distinct</strong> letters in the <span data-keyword="substring-nonempty">substring</span> <code>s[0..i]</code> <strong>equals</strong> the number of <strong>distinct</strong> letters in the substring <code>s[i + 1..n - 1]</code>.</p>

<p>Return an integer array <code>ans</code>, where <code>ans[j]</code> is the <strong>smallest</strong> balanced split for <code>queries[j]</code>, or -1 if none exists.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;abcba&quot;, queries = [&quot;ac&quot;,&quot;aa&quot;,&quot;bb&quot;,&quot;yz&quot;]</span></p>

<p><strong>Output:</strong> <span class="example-io">[-1,0,1,0]</span></p>

<p><strong>Explanation:</strong></p>

<p>Ignored letters are shown as <code>_</code>.</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">Query</th>
			<th scope="col" style="text-align:center;">i</th>
			<th scope="col" style="text-align:center;">s[0..i]</th>
			<th scope="col" style="text-align:center;">Left count</th>
			<th scope="col" style="text-align:center;">s[i + 1..n - 1]</th>
			<th scope="col" style="text-align:center;">Right count</th>
			<th scope="col" style="text-align:center;">Answer</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td rowspan="4" style="text-align:center;">&quot;ac&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;a&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;bcba&quot;</td>
			<td style="text-align:center;">3</td>
			<td rowspan="4" style="text-align:center;">-1</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;ab&quot;</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">&quot;cba&quot;</td>
			<td style="text-align:center;">3</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">&quot;abc&quot;</td>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">&quot;ba&quot;</td>
			<td style="text-align:center;">2</td>
		</tr>
		<tr>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">&quot;abcb&quot;</td>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">&quot;a&quot;</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">&quot;aa&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;a&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;___a&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
		</tr>
		<tr>
			<td style="text-align:center;">&quot;bb&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;_b&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;_b_&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">&quot;yz&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;_&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;____&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
		</tr>
	</tbody>
</table>
</div>

<p>Thus, <code>ans = [-1, 0, 1, 0]</code>.</p>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;aabbc&quot;, queries = [&quot;ac&quot;,&quot;ab&quot;,&quot;cc&quot;,&quot;dz&quot;]</span></p>

<p><strong>Output:</strong> <span class="example-io">[2,1,-1,0]</span></p>

<p><strong>Explanation:</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">Query</th>
			<th scope="col" style="text-align:center;">i</th>
			<th scope="col" style="text-align:center;">s[0..i]</th>
			<th scope="col" style="text-align:center;">Left count</th>
			<th scope="col" style="text-align:center;">s[i + 1..n - 1]</th>
			<th scope="col" style="text-align:center;">Right count</th>
			<th scope="col" style="text-align:center;">Answer</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">&quot;ac&quot;</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">&quot;aab&quot;</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">&quot;bc&quot;</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">2</td>
		</tr>
		<tr>
			<td style="text-align:center;">&quot;ab&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;aa&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;bb_&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td rowspan="4" style="text-align:center;">&quot;cc&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;_&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;___c&quot;</td>
			<td style="text-align:center;">1</td>
			<td rowspan="4" style="text-align:center;">-1</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;__&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;__c&quot;</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">&quot;___&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;_c&quot;</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">&quot;____&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;c&quot;</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">&quot;dz&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;_&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;____&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
		</tr>
	</tbody>
</table>

<p>Thus, <code>ans = [2, 1, -1, 0]</code>.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;ab&quot;, queries = [&quot;ab&quot;,&quot;aa&quot;,&quot;yz&quot;]</span></p>

<p><strong>Output:</strong> <span class="example-io">[0,-1,0]</span></p>

<p><strong>Explanation:</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">Query</th>
			<th scope="col" style="text-align:center;">i</th>
			<th scope="col" style="text-align:center;">s[0..i]</th>
			<th scope="col" style="text-align:center;">Left count</th>
			<th scope="col" style="text-align:center;">s[i + 1..n - 1]</th>
			<th scope="col" style="text-align:center;">Right count</th>
			<th scope="col" style="text-align:center;">Answer</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">&quot;ab&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;a&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;b&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
		</tr>
		<tr>
			<td style="text-align:center;">&quot;aa&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;a&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;_&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">-1</td>
		</tr>
		<tr>
			<td style="text-align:center;">&quot;yz&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;_&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;_&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
		</tr>
	</tbody>
</table>

<p>Thus, <code>ans = [0, -1, 0]</code>.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>2 &lt;= n == s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> consists of lowercase English letters.</li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[j].length == 2</code></li>
	<li><code>queries[j]</code> consists of lowercase English letters.</li>
	<li><code>queries[j][0] &lt;= queries[j][1]</code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Binary Search

<!-- thinking:start -->

> **Thinking**
>
> Both $n$ and the number of queries reach $10^5$. Enumerating every split and recounting distinct letters on both sides is too slow.
>
> A query only cares about one interval of the alphabet. A letter occurs in $s[0..i]$ exactly when its first index is at most $i$, and it occurs in $s[i+1..n-1]$ exactly when its last index is greater than $i$.
>
> Let $\textit{diff}(i)$ be the left count minus the right count. As $i$ grows, the left side only gains letters and the right side only loses them, so $\textit{diff}$ never decreases. The smallest balanced split is the smallest index with $\textit{diff}(i)=0$.
>
> One scan records the first and last index of every letter. Each query keeps the letters that actually appear in its range, then binary-searches the first position with $\textit{diff}(i)\ge 0$. That position is the answer when the difference is exactly $0$. If it jumps over $0$, the answer is $-1$. There are at most $26^2$ distinct queries, so the results are cached.

<!-- thinking:end -->

Scan $s$ from left to right and record the first and last index of every letter. A letter that never appears stays $-1$.

For a query $[c,d]$, keep only the letters in that range that occur in $s$. At index $i$, $\textit{diff}(i)$ is the number of those letters on the left minus the number on the right. It never decreases. If $\textit{diff}(0)>0$, later indices stay positive, so return $-1$. If $\textit{diff}(0)=0$, the smallest split is $0$. If $\textit{diff}(n-2)<0$, return $-1$.

Otherwise binary-search $[1,n-2]$ for the smallest $i$ with $\textit{diff}(i)\ge 0$. If that value is exactly $0$, it is the answer. If it is greater than $0$, the difference jumped from negative to positive, so return $-1$.

Each pair $(c,d)$ is computed once.

The time complexity is $O(n+C^{2}\log n+q)$, and the space complexity is $O(C^{2})$, where $n$ is the length of $s$, $q$ is the number of queries, and $C=26$.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def balancedSplits(self, s: str, queries: list[str]) -> list[int]:
        n = len(s)
        first = [-1] * 26
        last = [-1] * 26

        for i, ch in enumerate(s):
            c = ord(ch) - ord('a')
            if first[c] == -1:
                first[c] = i
            last[c] = i

        memo = {}
        ans = []

        for q in queries:
            c = ord(q[0]) - ord('a')
            d = ord(q[1]) - ord('a')
            key = (c, d)

            if key in memo:
                ans.append(memo[key])
                continue

            active = [(first[x], last[x]) for x in range(c, d + 1) if first[x] != -1]

            if not active:
                memo[key] = 0
                ans.append(0)
                continue

            d0 = sum((1 if f <= 0 else 0) - (1 if l > 0 else 0) for f, l in active)
            if d0 > 0:
                memo[key] = -1
                ans.append(-1)
                continue
            if d0 == 0:
                memo[key] = 0
                ans.append(0)
                continue

            end = n - 2
            d_end = sum(
                (1 if f <= end else 0) - (1 if l > end else 0) for f, l in active
            )
            if d_end < 0:
                memo[key] = -1
                ans.append(-1)
                continue

            lo, hi = 1, end
            while lo < hi:
                mid = (lo + hi) >> 1
                diff = sum(
                    (1 if f <= mid else 0) - (1 if l > mid else 0) for f, l in active
                )
                if diff >= 0:
                    hi = mid
                else:
                    lo = mid + 1

            final_diff = sum(
                (1 if f <= lo else 0) - (1 if l > lo else 0) for f, l in active
            )
            res = lo if final_diff == 0 else -1
            memo[key] = res
            ans.append(res)

        return ans
```

#### Java

```java
class Solution {
    public int[] balancedSplits(String s, String[] queries) {
        int n = s.length();
        int[] first = new int[26];
        int[] last = new int[26];
        Arrays.fill(first, -1);
        Arrays.fill(last, -1);

        for (int i = 0; i < n; ++i) {
            int c = s.charAt(i) - 'a';
            if (first[c] == -1) {
                first[c] = i;
            }
            last[c] = i;
        }

        int[][] memo = new int[26][26];
        for (int i = 0; i < 26; ++i) {
            Arrays.fill(memo[i], -2);
        }

        int[] curFirst = new int[26];
        int[] curLast = new int[26];
        int qLen = queries.length;
        int[] ans = new int[qLen];

        for (int k = 0; k < qLen; ++k) {
            int c = queries[k].charAt(0) - 'a';
            int d = queries[k].charAt(1) - 'a';

            if (memo[c][d] != -2) {
                ans[k] = memo[c][d];
                continue;
            }

            int m = 0;
            for (int x = c; x <= d; ++x) {
                if (first[x] != -1) {
                    curFirst[m] = first[x];
                    curLast[m] = last[x];
                    ++m;
                }
            }

            if (m == 0) {
                memo[c][d] = 0;
                ans[k] = 0;
                continue;
            }

            int d0 = 0;
            for (int j = 0; j < m; ++j) {
                if (curFirst[j] <= 0) {
                    ++d0;
                }
                if (curLast[j] > 0) {
                    --d0;
                }
            }

            if (d0 > 0) {
                memo[c][d] = -1;
                ans[k] = -1;
                continue;
            }
            if (d0 == 0) {
                memo[c][d] = 0;
                ans[k] = 0;
                continue;
            }

            int dEnd = 0;
            int end = n - 2;
            for (int j = 0; j < m; ++j) {
                if (curFirst[j] <= end) {
                    ++dEnd;
                }
                if (curLast[j] > end) {
                    --dEnd;
                }
            }

            if (dEnd < 0) {
                memo[c][d] = -1;
                ans[k] = -1;
                continue;
            }

            int lo = 1, hi = end;
            while (lo < hi) {
                int mid = (lo + hi) >>> 1;
                int diff = 0;
                for (int j = 0; j < m; ++j) {
                    if (curFirst[j] <= mid) {
                        ++diff;
                    }
                    if (curLast[j] > mid) {
                        --diff;
                    }
                }
                if (diff >= 0) {
                    hi = mid;
                } else {
                    lo = mid + 1;
                }
            }

            int finalDiff = 0;
            for (int j = 0; j < m; ++j) {
                if (curFirst[j] <= lo) {
                    ++finalDiff;
                }
                if (curLast[j] > lo) {
                    --finalDiff;
                }
            }

            memo[c][d] = finalDiff == 0 ? lo : -1;
            ans[k] = memo[c][d];
        }

        return ans;
    }
}
```

#### C++

```cpp
class Solution {
public:
    vector<int> balancedSplits(string s, vector<string>& queries) {
        int n = s.length();
        int first[26], last[26];
        memset(first, -1, sizeof(first));
        memset(last, -1, sizeof(last));

        for (int i = 0; i < n; ++i) {
            int c = s[i] - 'a';
            if (first[c] == -1) {
                first[c] = i;
            }
            last[c] = i;
        }

        int memo[26][26];
        for (int i = 0; i < 26; ++i) {
            for (int j = 0; j < 26; ++j) {
                memo[i][j] = -2;
            }
        }

        int curFirst[26], curLast[26];
        int qLen = queries.size();
        vector<int> ans(qLen);

        for (int k = 0; k < qLen; ++k) {
            int c = queries[k][0] - 'a';
            int d = queries[k][1] - 'a';

            if (memo[c][d] != -2) {
                ans[k] = memo[c][d];
                continue;
            }

            int m = 0;
            for (int x = c; x <= d; ++x) {
                if (first[x] != -1) {
                    curFirst[m] = first[x];
                    curLast[m] = last[x];
                    ++m;
                }
            }

            if (m == 0) {
                memo[c][d] = 0;
                ans[k] = 0;
                continue;
            }

            auto evalDiff = [&](int idx) -> int {
                int diff = 0;
                for (int j = 0; j < m; ++j) {
                    if (curFirst[j] <= idx) {
                        ++diff;
                    }
                    if (curLast[j] > idx) {
                        --diff;
                    }
                }
                return diff;
            };

            int d0 = evalDiff(0);
            if (d0 > 0) {
                memo[c][d] = -1;
                ans[k] = -1;
                continue;
            }
            if (d0 == 0) {
                memo[c][d] = 0;
                ans[k] = 0;
                continue;
            }

            int dEnd = evalDiff(n - 2);
            if (dEnd < 0) {
                memo[c][d] = -1;
                ans[k] = -1;
                continue;
            }

            int lo = 1, hi = n - 2;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                if (evalDiff(mid) >= 0) {
                    hi = mid;
                } else {
                    lo = mid + 1;
                }
            }

            memo[c][d] = evalDiff(lo) == 0 ? lo : -1;
            ans[k] = memo[c][d];
        }

        return ans;
    }
};
```

#### Go

```go
func balancedSplits(s string, queries []string) []int {
	n := len(s)
	first := make([]int, 26)
	last := make([]int, 26)
	for i := range first {
		first[i] = -1
		last[i] = -1
	}

	for i := 0; i < n; i++ {
		c := int(s[i] - 'a')
		if first[c] == -1 {
			first[c] = i
		}
		last[c] = i
	}

	memo := make([][26]int, 26)
	for i := range memo {
		for j := range memo[i] {
			memo[i][j] = -2
		}
	}

	curFirst := make([]int, 26)
	curLast := make([]int, 26)
	qLen := len(queries)
	ans := make([]int, qLen)

	for k := 0; k < qLen; k++ {
		c := int(queries[k][0] - 'a')
		d := int(queries[k][1] - 'a')

		if memo[c][d] != -2 {
			ans[k] = memo[c][d]
			continue
		}

		m := 0
		for x := c; x <= d; x++ {
			if first[x] != -1 {
				curFirst[m] = first[x]
				curLast[m] = last[x]
				m++
			}
		}

		if m == 0 {
			memo[c][d] = 0
			ans[k] = 0
			continue
		}

		d0 := 0
		for j := 0; j < m; j++ {
			if curFirst[j] <= 0 {
				d0++
			}
			if curLast[j] > 0 {
				d0--
			}
		}

		if d0 > 0 {
			memo[c][d] = -1
			ans[k] = -1
			continue
		}
		if d0 == 0 {
			memo[c][d] = 0
			ans[k] = 0
			continue
		}

		dEnd := 0
		end := n - 2
		for j := 0; j < m; j++ {
			if curFirst[j] <= end {
				dEnd++
			}
			if curLast[j] > end {
				dEnd--
			}
		}

		if dEnd < 0 {
			memo[c][d] = -1
			ans[k] = -1
			continue
		}

		lo, hi := 1, end
		for lo < hi {
			mid := (lo + hi) >> 1
			diff := 0
			for j := 0; j < m; j++ {
				if curFirst[j] <= mid {
					diff++
				}
				if curLast[j] > mid {
					diff--
				}
			}
			if diff >= 0 {
				hi = mid
			} else {
				lo = mid + 1
			}
		}

		finalDiff := 0
		for j := 0; j < m; j++ {
			if curFirst[j] <= lo {
				finalDiff++
			}
			if curLast[j] > lo {
				finalDiff--
			}
		}

		if finalDiff == 0 {
			memo[c][d] = lo
		} else {
			memo[c][d] = -1
		}
		ans[k] = memo[c][d]
	}

	return ans
}
```

#### TypeScript

```ts
function balancedSplits(s: string, queries: string[]): number[] {
    const n = s.length;
    const first = new Int32Array(26).fill(-1);
    const last = new Int32Array(26).fill(-1);

    for (let i = 0; i < n; ++i) {
        const c = s.charCodeAt(i) - 'a'.charCodeAt(0);
        if (first[c] === -1) {
            first[c] = i;
        }
        last[c] = i;
    }

    const memo = new Int32Array(676).fill(-2);
    const curFirst = new Int32Array(26);
    const curLast = new Int32Array(26);

    const qLen = queries.length;
    const ans: number[] = new Array(qLen);

    for (let k = 0; k < qLen; ++k) {
        const c = queries[k].charCodeAt(0) - 'a'.charCodeAt(0);
        const d = queries[k].charCodeAt(1) - 'a'.charCodeAt(0);
        const key = c * 26 + d;

        if (memo[key] !== -2) {
            ans[k] = memo[key];
            continue;
        }

        let m = 0;
        for (let x = c; x <= d; ++x) {
            if (first[x] !== -1) {
                curFirst[m] = first[x];
                curLast[m] = last[x];
                ++m;
            }
        }

        if (m === 0) {
            memo[key] = 0;
            ans[k] = 0;
            continue;
        }

        let d0 = 0;
        for (let j = 0; j < m; ++j) {
            if (curFirst[j] <= 0) {
                ++d0;
            }
            if (curLast[j] > 0) {
                --d0;
            }
        }

        if (d0 > 0) {
            memo[key] = -1;
            ans[k] = -1;
            continue;
        }
        if (d0 === 0) {
            memo[key] = 0;
            ans[k] = 0;
            continue;
        }

        let dEnd = 0;
        const end = n - 2;
        for (let j = 0; j < m; ++j) {
            if (curFirst[j] <= end) {
                ++dEnd;
            }
            if (curLast[j] > end) {
                --dEnd;
            }
        }

        if (dEnd < 0) {
            memo[key] = -1;
            ans[k] = -1;
            continue;
        }

        let lo = 1;
        let hi = end;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            let diff = 0;
            for (let j = 0; j < m; ++j) {
                if (curFirst[j] <= mid) {
                    ++diff;
                }
                if (curLast[j] > mid) {
                    --diff;
                }
            }
            if (diff >= 0) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }

        let finalDiff = 0;
        for (let j = 0; j < m; ++j) {
            if (curFirst[j] <= lo) {
                ++finalDiff;
            }
            if (curLast[j] > lo) {
                --finalDiff;
            }
        }

        memo[key] = finalDiff === 0 ? lo : -1;
        ans[k] = memo[key];
    }

    return ans;
}
```

#### JavaScript

```js
/**
 * @param {string} s
 * @param {string[]} queries
 * @return {number[]}
 */
var balancedSplits = function (s, queries) {
    const n = s.length;
    const first = new Int32Array(26).fill(-1);
    const last = new Int32Array(26).fill(-1);

    for (let i = 0; i < n; ++i) {
        const c = s.charCodeAt(i) - 'a'.charCodeAt(0);
        if (first[c] === -1) {
            first[c] = i;
        }
        last[c] = i;
    }

    const memo = new Int32Array(676).fill(-2);
    const curFirst = new Int32Array(26);
    const curLast = new Int32Array(26);

    const qLen = queries.length;
    const ans = new Array(qLen);

    for (let k = 0; k < qLen; ++k) {
        const c = queries[k].charCodeAt(0) - 'a'.charCodeAt(0);
        const d = queries[k].charCodeAt(1) - 'a'.charCodeAt(0);
        const key = c * 26 + d;

        if (memo[key] !== -2) {
            ans[k] = memo[key];
            continue;
        }

        let m = 0;
        for (let x = c; x <= d; ++x) {
            if (first[x] !== -1) {
                curFirst[m] = first[x];
                curLast[m] = last[x];
                ++m;
            }
        }

        if (m === 0) {
            memo[key] = 0;
            ans[k] = 0;
            continue;
        }

        let d0 = 0;
        for (let j = 0; j < m; ++j) {
            if (curFirst[j] <= 0) {
                ++d0;
            }
            if (curLast[j] > 0) {
                --d0;
            }
        }

        if (d0 > 0) {
            memo[key] = -1;
            ans[k] = -1;
            continue;
        }
        if (d0 === 0) {
            memo[key] = 0;
            ans[k] = 0;
            continue;
        }

        let dEnd = 0;
        const end = n - 2;
        for (let j = 0; j < m; ++j) {
            if (curFirst[j] <= end) {
                ++dEnd;
            }
            if (curLast[j] > end) {
                --dEnd;
            }
        }

        if (dEnd < 0) {
            memo[key] = -1;
            ans[k] = -1;
            continue;
        }

        let lo = 1;
        let hi = end;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            let diff = 0;
            for (let j = 0; j < m; ++j) {
                if (curFirst[j] <= mid) {
                    ++diff;
                }
                if (curLast[j] > mid) {
                    --diff;
                }
            }
            if (diff >= 0) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }

        let finalDiff = 0;
        for (let j = 0; j < m; ++j) {
            if (curFirst[j] <= lo) {
                ++finalDiff;
            }
            if (curLast[j] > lo) {
                --finalDiff;
            }
        }

        memo[key] = finalDiff === 0 ? lo : -1;
        ans[k] = memo[key];
    }

    return ans;
};
```

#### C#

```cs
public class Solution {
    public int[] BalancedSplits(string s, string[] queries) {
        int n = s.Length;
        int[] first = new int[26];
        int[] last = new int[26];
        Array.Fill(first, -1);
        Array.Fill(last, -1);

        for (int i = 0; i < n; ++i) {
            int c = s[i] - 'a';
            if (first[c] == -1) {
                first[c] = i;
            }
            last[c] = i;
        }

        int[,] memo = new int[26, 26];
        for (int i = 0; i < 26; ++i) {
            for (int j = 0; j < 26; ++j) {
                memo[i, j] = -2;
            }
        }

        int[] curFirst = new int[26];
        int[] curLast = new int[26];
        int qLen = queries.Length;
        int[] ans = new int[qLen];

        for (int k = 0; k < qLen; ++k) {
            int c = queries[k][0] - 'a';
            int d = queries[k][1] - 'a';

            if (memo[c, d] != -2) {
                ans[k] = memo[c, d];
                continue;
            }

            int m = 0;
            for (int x = c; x <= d; ++x) {
                if (first[x] != -1) {
                    curFirst[m] = first[x];
                    curLast[m] = last[x];
                    ++m;
                }
            }

            if (m == 0) {
                memo[c, d] = 0;
                ans[k] = 0;
                continue;
            }

            int d0 = 0;
            for (int j = 0; j < m; ++j) {
                if (curFirst[j] <= 0) {
                    ++d0;
                }
                if (curLast[j] > 0) {
                    --d0;
                }
            }

            if (d0 > 0) {
                memo[c, d] = -1;
                ans[k] = -1;
                continue;
            }
            if (d0 == 0) {
                memo[c, d] = 0;
                ans[k] = 0;
                continue;
            }

            int dEnd = 0;
            int end = n - 2;
            for (int j = 0; j < m; ++j) {
                if (curFirst[j] <= end) {
                    ++dEnd;
                }
                if (curLast[j] > end) {
                    --dEnd;
                }
            }

            if (dEnd < 0) {
                memo[c, d] = -1;
                ans[k] = -1;
                continue;
            }

            int lo = 1, hi = end;
            while (lo < hi) {
                int mid = (lo + hi) >> 1;
                int diff = 0;
                for (int j = 0; j < m; ++j) {
                    if (curFirst[j] <= mid) {
                        ++diff;
                    }
                    if (curLast[j] > mid) {
                        --diff;
                    }
                }
                if (diff >= 0) {
                    hi = mid;
                } else {
                    lo = mid + 1;
                }
            }

            int finalDiff = 0;
            for (int j = 0; j < m; ++j) {
                if (curFirst[j] <= lo) {
                    ++finalDiff;
                }
                if (curLast[j] > lo) {
                    --finalDiff;
                }
            }

            memo[c, d] = finalDiff == 0 ? lo : -1;
            ans[k] = memo[c, d];
        }

        return ans;
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
