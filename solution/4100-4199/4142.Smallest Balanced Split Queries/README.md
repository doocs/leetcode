---
comments: true
difficulty: 困难
rating: 1989
source: 第 532 场周赛 Q4
---

<!-- problem:start -->

# [4142. 最小平衡分割点](https://leetcode.cn/problems/smallest-balanced-split-queries)

[English Version](/solution/4100-4199/4142.Smallest%20Balanced%20Split%20Queries/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个长度为 <code>n</code> 且仅由小写英文字母组成的字符串 <code>s</code>，以及一个字符串数组 <code>queries</code>，其中 <code>queries[j] = "c<sub>j</sub>d<sub>j</sub>"</code> 是一个由两个字符组成的字符串，满足 <code>c<sub>j</sub> &lt;= d<sub>j</sub></code>。</p>

<p>对于一次查询 <code>queries[j]</code>，只统计落在区间 <code>c<sub>j</sub></code> 到 <code>d<sub>j</sub></code> <strong>之内（包含边界）</strong>的字母。<code>s</code> 中的其他所有字母都将被&nbsp;<strong>忽略&nbsp;</strong>。</p>

<p>如果一个下标&nbsp;<code>i</code>&nbsp;（<code>0 &lt;= i &lt; n - 1</code>）满足&nbsp;<code>s[0..i]</code> 中&nbsp;<strong>不同&nbsp;</strong>字母的数量&nbsp;<strong>等于</strong> <code>s[i + 1..n - 1]</code> 中&nbsp;<strong>不同&nbsp;</strong>字母的数量， 那么称它为该查询的 <strong>平衡分割点&nbsp;</strong>。</p>

<p>返回一个整数数组 <code>ans</code>，其中 <code>ans[j]</code> 是对应于 <code>queries[j]</code> 的&nbsp;<strong>最小&nbsp;</strong>平衡分割点下标，如果不存在，则为 -1。</p>

<p><strong>子串&nbsp;</strong>是字符串中连续且&nbsp;<strong>非空&nbsp;</strong>的字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abcba", queries = ["ac","aa","bb","yz"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[-1,0,1,0]</span></p>

<p><strong>解释：</strong></p>

<p>被忽略的字母用 <code>_</code> 表示。</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">查询</th>
			<th scope="col" style="text-align:center;">下标 i</th>
			<th scope="col" style="text-align:center;">s[0..i]</th>
			<th scope="col" style="text-align:center;">左侧计数</th>
			<th scope="col" style="text-align:center;">s[i + 1..n - 1]</th>
			<th scope="col" style="text-align:center;">右侧计数</th>
			<th scope="col" style="text-align:center;">答案</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td rowspan="4" style="text-align:center;">"ac"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"bcba"</td>
			<td style="text-align:center;">3</td>
			<td rowspan="4" style="text-align:center;">-1</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"ab"</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">"cba"</td>
			<td style="text-align:center;">3</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">"abc"</td>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">"ba"</td>
			<td style="text-align:center;">2</td>
		</tr>
		<tr>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">"abcb"</td>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">"aa"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"___a"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
		</tr>
		<tr>
			<td style="text-align:center;">"bb"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"_b"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"_b_"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">"yz"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"____"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
		</tr>
	</tbody>
</table>
</div>

<p>因此，<code>ans = [-1, 0, 1, 0]</code>。</p>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aabbc", queries = ["ac","ab","cc","dz"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,1,-1,0]</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">查询</th>
			<th scope="col" style="text-align:center;">下标 i</th>
			<th scope="col" style="text-align:center;">s[0..i]</th>
			<th scope="col" style="text-align:center;">左侧计数</th>
			<th scope="col" style="text-align:center;">s[i + 1..n - 1]</th>
			<th scope="col" style="text-align:center;">右侧计数</th>
			<th scope="col" style="text-align:center;">答案</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">"ac"</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">"aab"</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">"bc"</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">2</td>
		</tr>
		<tr>
			<td style="text-align:center;">"ab"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"aa"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"bb_"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td rowspan="4" style="text-align:center;">"cc"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"___c"</td>
			<td style="text-align:center;">1</td>
			<td rowspan="4" style="text-align:center;">-1</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"__"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"__c"</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">"___"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_c"</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">"____"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"c"</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">"dz"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"____"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [2, 1, -1, 0]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "ab", queries = ["ab","aa","yz"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,-1,0]</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">查询</th>
			<th scope="col" style="text-align:center;">下标 i</th>
			<th scope="col" style="text-align:center;">s[0..i]</th>
			<th scope="col" style="text-align:center;">左侧计数</th>
			<th scope="col" style="text-align:center;">s[i + 1..n - 1]</th>
			<th scope="col" style="text-align:center;">右侧计数</th>
			<th scope="col" style="text-align:center;">答案</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">"ab"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"b"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
		</tr>
		<tr>
			<td style="text-align:center;">"aa"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">-1</td>
		</tr>
		<tr>
			<td style="text-align:center;">"yz"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [0, -1, 0]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[j].length == 2</code></li>
	<li><code>queries[j]</code> 仅包含小写英文字母。</li>
	<li><code>queries[j][0] &lt;= queries[j][1]</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：二分查找

<!-- thinking:start -->

> **思考**
>
> $n$ 和查询个数都到 $10^5$。对每个查询枚举全部分割点，再统计左右两侧的不同字母，过不了。
>
> 一次查询只关心字母表上的一段。某个字母是否出现在 $s[0..i]$，只取决于它第一次出现的位置是否不超过 $i$；是否出现在 $s[i+1..n-1]$，只取决于它最后一次出现的位置是否大于 $i$。
>
> 令 $\textit{diff}(i)$ 为左侧种类数减去右侧种类数。 $i$ 增大时左侧只会变多，右侧只会变少，所以 $\textit{diff}$ 不下降。最小的平衡分割点就是最小的使 $\textit{diff}(i)=0$ 的下标。
>
> 先一遍扫出每个字母的首尾位置。每个查询只保留区间内真正出现过的字母，再二分第一个 $\textit{diff}(i)\ge 0$ 的位置。若那里恰好为 $0$ 就返回，否则差值跳过了 $0$，答案是 $-1$。不同查询最多 $26^2$ 种，结果记下来。

<!-- thinking:end -->

从左到右扫描 $s$，记下每个字母第一次和最后一次出现的下标，没出现过的记为 $-1$。

对查询 $[c,d]$，只保留这段里出现过的字母。下标 $i$ 处的差值是左侧种类数减去右侧种类数，记为 $\textit{diff}(i)$。它不下降。 $i=0$ 时差值已经大于 $0$，后面不可能再等于 $0$，返回 $-1$。差值等于 $0$ 时，最小分割点就是 $0$。 $i=n-2$ 时差值仍小于 $0$，返回 $-1$。

否则在 $[1,n-2]$ 上二分，找到最小的 $i$ 使 $\textit{diff}(i)\ge 0$。若该值正好是 $0$，它就是答案；若大于 $0$，说明差值从负数直接跳到正数，返回 $-1$。

相同的 $(c,d)$ 只计算一次。

时间复杂度 $O(n+C^{2}\log n+q)$，空间复杂度 $O(C^{2})$。其中 $n$ 是字符串长度， $q$ 是查询个数， $C=26$。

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
