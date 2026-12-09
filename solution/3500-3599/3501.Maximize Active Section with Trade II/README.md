---
comments: true
difficulty: 困难
rating: 2940
source: 第 153 场双周赛 Q4
tags:
    - 线段树
    - 数组
    - 字符串
    - 二分查找
---

<!-- problem:start -->

# [3501. 操作后最大活跃区段数 II](https://leetcode.cn/problems/maximize-active-section-with-trade-ii)

[English Version](/solution/3500-3599/3501.Maximize%20Active%20Section%20with%20Trade%20II/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个长度为 <code>n</code>&nbsp;的二进制字符串 <code>s</code>&nbsp;，其中：</p>

<ul>
	<li><code>'1'</code> 表示一个 <strong>活跃</strong> 区段。</li>
	<li><code>'0'</code> 表示一个 <strong>非活跃</strong> 区段。</li>
</ul>

<p>你最多可以进行一次 <strong>操作</strong>&nbsp;来最大化 <code>s</code> 中活跃区段的数量。在一次操作中，你可以：</p>

<ul>
	<li>将一个被 <code>'0'</code> 包围的连续 <code>'1'</code> 区块转换为全 <code>'0'</code>。</li>
	<li>然后，将一个被 <code>'1'</code> 包围的连续 <code>'0'</code> 区块转换为全 <code>'1'</code>。</li>
</ul>

<p>此外，你还有一个 <strong>二维数组</strong> <code>queries</code>，其中 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code> 表示子字符串 <code>s[l<sub>i</sub>...r<sub>i</sub>]</code>。</p>

<p>对于每个查询，确定在对子字符串 <code>s[l<sub>i</sub>...r<sub>i</sub>]</code> 进行最优操作后，字符串 <code>s</code> 中 <strong>可能的最大</strong> 活跃区段数。</p>

<p>返回一个数组 <code>answer</code>，其中 <code>answer[i]</code> 是&nbsp;<code>queries[i]</code> 的结果。</p>

<p><strong>注意</strong></p>

<ul>
	<li>对于每个查询，仅对 <code>s[l<sub>i</sub>...r<sub>i</sub>]</code> 处理时，将其看作是在两端都加上一个 <code>'1'</code> 后的字符串，形成 <code>t = '1' + s[l<sub>i</sub>...r<sub>i</sub>] + '1'</code>。这些额外的 <code>'1'</code> 不会对最终的活跃区段数有贡献。</li>
	<li>各个查询相互独立。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "01", queries = [[0,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1]</span></p>

<p><strong>解释：</strong></p>

<p>因为没有被 <code>'0'</code> 包围的 <code>'1'</code> 区块，所以没有有效的操作可以进行。最大活跃区段数是 1。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "0100", queries = [[0,3],[0,2],[1,3],[2,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[4,3,1,1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>
	<p>查询 <code>[0, 3]</code> → 子字符串 <code>"0100"</code> → 变为 <code>"101001"</code><br />
	选择 <code>"0100"</code>，<code>"0100"</code> → <code>"0000"</code> → <code>"1111"</code>。<br />
	最终字符串（去掉添加的 <code>'1'</code>）为 <code>"1111"</code>。最大活跃区段数为 4。</p>
	</li>
	<li>
	<p>查询 <code>[0, 2]</code> → 子字符串 <code>"010"</code> → 变为 <code>"10101"</code><br />
	选择 <code>"010"</code>，<code>"010"</code> → <code>"000"</code> → <code>"111"</code>。<br />
	最终字符串（去掉添加的 <code>'1'</code>）为 <code>"1110"</code>。最大活跃区段数为 3。</p>
	</li>
	<li>
	<p>查询 <code>[1, 3]</code> → 子字符串 <code>"100"</code> → 变为 <code>"11001"</code><br />
	因为没有被 <code>'0'</code> 包围的 <code>'1'</code> 区块，所以没有有效的操作可以进行。最大活跃区段数为 1。</p>
	</li>
	<li>
	<p>查询 <code>[2, 3]</code> → 子字符串 <code>"00"</code> → 变为 <code>"1001"</code><br />
	因为没有被 <code>'0'</code> 包围的 <code>'1'</code> 区块，所以没有有效的操作可以进行。最大活跃区段数为 1。</p>
	</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "1000100", queries = [[1,5],[0,6],[0,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[6,7,2]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>
	<p>查询 <code>[1, 5]</code> → 子字符串 <code>"00010"</code> → 变为 <code>"1000101"</code><br />
	选择 <code>"00010"</code>，<code>"00010"</code> → <code>"00000"</code> → <code>"11111"</code>。<br />
	最终字符串（去掉添加的 <code>'1'</code>）为 <code>"1111110"</code>。最大活跃区段数为 6。</p>
	</li>
	<li>
	<p>查询 <code>[0, 6]</code> → 子字符串 <code>"1000100"</code> → 变为 <code>"110001001"</code><br />
	选择 <code>"000100"</code>，<code>"000100"</code> → <code>"000000"</code> → <code>"111111"</code>。<br />
	最终字符串（去掉添加的 <code>'1'</code>）为 <code>"1111111"</code>。最大活跃区段数为 7。</p>
	</li>
	<li>
	<p>查询 <code>[0, 4]</code> → 子字符串 <code>"10001"</code> → 变为 <code>"1100011"</code><br />
	因为没有被 <code>'0'</code> 包围的 <code>'1'</code> 区块，所以没有有效的操作可以进行。最大活跃区段数为 2。</p>
	</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "01010", queries = [[0,3],[1,4],[1,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[4,4,2]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>
	<p>查询 <code>[0, 3]</code> → 子字符串 <code>"0101"</code> → 变为 <code>"101011"</code><br />
	选择 <code>"010"</code>，<code>"010"</code> → <code>"000"</code> → <code>"111"</code>。<br />
	最终字符串（去掉添加的 <code>'1'</code>）为 <code>"11110"</code>。最大活跃区段数为 4。</p>
	</li>
	<li>
	<p>查询 <code>[1, 4]</code> → 子字符串 <code>"1010"</code> → 变为 <code>"110101"</code><br />
	选择 <code>"010"</code>，<code>"010"</code> → <code>"000"</code> → <code>"111"</code>。<br />
	最终字符串（去掉添加的 <code>'1'</code>）为 <code>"01111"</code>。最大活跃区段数为 4。</p>
	</li>
	<li>
	<p>查询 <code>[1, 3]</code> → 子字符串 <code>"101"</code> → 变为 <code>"11011"</code><br />
	因为没有被 <code>'0'</code> 包围的 <code>'1'</code> 区块，所以没有有效的操作可以进行。最大活跃区段数为 2。</p>
	</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 只有 <code>'0'</code> 或 <code>'1'</code>。</li>
	<li><code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt; n</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：ST 表

<!-- thinking:start -->

> **思考**
>
> 每次查询若扫描区间内全部 `'0'` 段再配对，总时间与 $q \cdot n$ 同阶，而 $n$、 $q$ 均可达 $10^5$。一次合法操作的净收益恰为两段被 `'1'` 隔开的连续 `'0'` 长度之和，查询答案等于整串中 `'1'` 的个数加上该区间内的最大收益。
>
> 完全落入区间的相邻段对可用 ST 表在 $O(1)$ 内取最大和；落在端点的残段只需与相邻完整段或彼此配对。为此先记录每段 $(\textit{start},\textit{len})$，再对相邻段长之和建稀疏表，每个查询作常数次比较即可。

<!-- thinking:end -->

一次合法操作的本质是：选中两段被 `'1'` 隔开的连续 `'0'`，先把中间的 `'1'` 变成 `'0'`，再把合并后的 `'0'` 段变成 `'1'`。净收益等于这两段 `'0'` 的长度之和，原有 `'1'` 的数量不变。因此每个查询的答案等于整串中 `'1'` 的个数，再加上该查询范围内一次操作能得到的最大收益。

查询 $[l, r]$ 只允许在 $s[l..r]$ 上操作，并且把子串看成 $t = \texttt{'1'} + s[l..r] + \texttt{'1'}$。因此：

- 完全落在区间内部的相邻 `'0'` 段对都可以作为候选，收益为两段长度之和；
- 若 $s[l]$ 或 $s[r]$ 落在某段 `'0'` 中间，则该段落在查询范围内的后缀 / 前缀也可以参与配对。

预处理时，将所有 `'0'` 段记录为 $(\textit{start}, \textit{len})$，并对相邻两段长度之和建立 ST 表。对每个查询：

1. 用 ST 表查询完全落在区间内部的相邻段对的最大和；
2. 再考虑左边界残段与下一段、右边界残段与上一段，以及左右残段恰好夹着一段 `'1'` 的情况。

取上述收益的最大值加到全局 `'1'` 的个数上即可。若无法操作，收益为 $0$。

时间复杂度 $O(n \log n + q)$，空间复杂度 $O(n \log n)$。其中 $n$ 是字符串长度， $q$ 是查询个数。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def maxActiveSectionsAfterTrade(
        self, s: str, queries: list[list[int]]
    ) -> list[int]:
        n = len(s)
        active = s.count('1')
        if '0' not in s:
            return [active] * len(queries)

        zeros = []
        idx = [0] * n
        for i in range(n):
            if s[i] == '0':
                if i and s[i - 1] == '0':
                    zeros[-1][1] += 1
                else:
                    zeros.append([i, 1])
            idx[i] = len(zeros) - 1

        m = len(zeros) - 1
        K = m.bit_length() if m else 0
        st = [[0] * max(m, 0) for _ in range(max(K, 1))]
        for i in range(m):
            st[0][i] = zeros[i][1] + zeros[i + 1][1]
        for k in range(1, K):
            for i in range(m - (1 << k) + 1):
                st[k][i] = max(st[k - 1][i], st[k - 1][i + (1 << (k - 1))])

        def query(l: int, r: int) -> int:
            if l > r or m <= 0:
                return 0
            k = (r - l + 1).bit_length() - 1
            return max(st[k][l], st[k][r - (1 << k) + 1])

        ans = []
        for L, R in queries:
            iL, iR = idx[L], idx[R]
            cntL = -1 if iL < 0 else zeros[iL][1] - (L - zeros[iL][0])
            cntR = -1 if iR < 0 else R - zeros[iR][0] + 1
            start = iL + 1
            end = iR - (s[R] == '0')
            best = active
            if start < end:
                best = max(best, active + query(start, end - 1))
            if s[L] == '0' and s[R] == '0' and iL + 1 == iR:
                best = max(best, active + cntL + cntR)
            if s[L] == '0' and iL + 1 < iR + (s[R] == '1'):
                best = max(best, active + cntL + zeros[iL + 1][1])
            if s[R] == '0' and iL < iR - 1:
                best = max(best, active + cntR + zeros[iR - 1][1])
            ans.append(best)
        return ans
```

#### Java

```java
class Solution {
    public List<Integer> maxActiveSectionsAfterTrade(String s, int[][] queries) {
        int n = s.length();
        int active = 0;
        for (int i = 0; i < n; ++i) {
            if (s.charAt(i) == '1') {
                ++active;
            }
        }
        List<Integer> ans = new ArrayList<>();
        if (s.indexOf('0') < 0) {
            for (int i = 0; i < queries.length; ++i) {
                ans.add(active);
            }
            return ans;
        }

        int[][] zeros = new int[n][2];
        int z = 0;
        int[] idx = new int[n];
        for (int i = 0; i < n; ++i) {
            if (s.charAt(i) == '0') {
                if (i > 0 && s.charAt(i - 1) == '0') {
                    ++zeros[z - 1][1];
                } else {
                    zeros[z][0] = i;
                    zeros[z++][1] = 1;
                }
            }
            idx[i] = z - 1;
        }

        int m = z - 1;
        int K = m > 0 ? 32 - Integer.numberOfLeadingZeros(m) : 0;
        int[][] st = new int[Math.max(K, 1)][Math.max(m, 0)];
        for (int i = 0; i < m; ++i) {
            st[0][i] = zeros[i][1] + zeros[i + 1][1];
        }
        for (int k = 1; k < K; ++k) {
            for (int i = 0; i + (1 << k) <= m; ++i) {
                st[k][i] = Math.max(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);
            }
        }

        for (int[] q : queries) {
            int L = q[0], R = q[1];
            int iL = idx[L], iR = idx[R];
            int cntL = iL < 0 ? -1 : zeros[iL][1] - (L - zeros[iL][0]);
            int cntR = iR < 0 ? -1 : R - zeros[iR][0] + 1;
            int start = iL + 1;
            int end = iR - (s.charAt(R) == '0' ? 1 : 0);
            int best = active;
            if (start < end) {
                best = Math.max(best, active + query(st, m, start, end - 1));
            }
            if (s.charAt(L) == '0' && s.charAt(R) == '0' && iL + 1 == iR) {
                best = Math.max(best, active + cntL + cntR);
            }
            if (s.charAt(L) == '0' && iL + 1 < iR + (s.charAt(R) == '1' ? 1 : 0)) {
                best = Math.max(best, active + cntL + zeros[iL + 1][1]);
            }
            if (s.charAt(R) == '0' && iL < iR - 1) {
                best = Math.max(best, active + cntR + zeros[iR - 1][1]);
            }
            ans.add(best);
        }
        return ans;
    }

    private int query(int[][] st, int m, int l, int r) {
        if (l > r || m <= 0) {
            return 0;
        }
        int k = 31 - Integer.numberOfLeadingZeros(r - l + 1);
        return Math.max(st[k][l], st[k][r - (1 << k) + 1]);
    }
}
```

#### C++

```cpp
class Solution {
public:
    vector<int> maxActiveSectionsAfterTrade(string s, vector<vector<int>>& queries) {
        int n = s.size();
        int active = count(s.begin(), s.end(), '1');
        if (s.find('0') == string::npos) {
            return vector<int>(queries.size(), active);
        }

        vector<pair<int, int>> zeros;
        vector<int> idx(n);
        for (int i = 0; i < n; ++i) {
            if (s[i] == '0') {
                if (i && s[i - 1] == '0') {
                    ++zeros.back().second;
                } else {
                    zeros.emplace_back(i, 1);
                }
            }
            idx[i] = (int) zeros.size() - 1;
        }

        int m = (int) zeros.size() - 1;
        int K = m ? 32 - __builtin_clz(m) : 0;
        vector<vector<int>> st(max(K, 1), vector<int>(max(m, 0)));
        for (int i = 0; i < m; ++i) {
            st[0][i] = zeros[i].second + zeros[i + 1].second;
        }
        for (int k = 1; k < K; ++k) {
            for (int i = 0; i + (1 << k) <= m; ++i) {
                st[k][i] = max(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);
            }
        }

        auto query = [&](int l, int r) {
            if (l > r || m <= 0) {
                return 0;
            }
            int k = 31 - __builtin_clz(r - l + 1);
            return max(st[k][l], st[k][r - (1 << k) + 1]);
        };

        vector<int> ans;
        ans.reserve(queries.size());
        for (auto& q : queries) {
            int L = q[0], R = q[1];
            int iL = idx[L], iR = idx[R];
            int cntL = iL < 0 ? -1 : zeros[iL].second - (L - zeros[iL].first);
            int cntR = iR < 0 ? -1 : R - zeros[iR].first + 1;
            int start = iL + 1;
            int end = iR - (s[R] == '0');
            int best = active;
            if (start < end) {
                best = max(best, active + query(start, end - 1));
            }
            if (s[L] == '0' && s[R] == '0' && iL + 1 == iR) {
                best = max(best, active + cntL + cntR);
            }
            if (s[L] == '0' && iL + 1 < iR + (s[R] == '1')) {
                best = max(best, active + cntL + zeros[iL + 1].second);
            }
            if (s[R] == '0' && iL < iR - 1) {
                best = max(best, active + cntR + zeros[iR - 1].second);
            }
            ans.push_back(best);
        }
        return ans;
    }
};
```

#### Go

```go
func maxActiveSectionsAfterTrade(s string, queries [][]int) []int {
	n := len(s)
	active := 0
	for i := 0; i < n; i++ {
		if s[i] == '1' {
			active++
		}
	}
	if strings.IndexByte(s, '0') < 0 {
		ans := make([]int, len(queries))
		for i := range ans {
			ans[i] = active
		}
		return ans
	}

	zeros := make([][2]int, 0, n)
	idx := make([]int, n)
	for i := 0; i < n; i++ {
		if s[i] == '0' {
			if i > 0 && s[i-1] == '0' {
				zeros[len(zeros)-1][1]++
			} else {
				zeros = append(zeros, [2]int{i, 1})
			}
		}
		idx[i] = len(zeros) - 1
	}

	m := len(zeros) - 1
	K := 0
	if m > 0 {
		K = bits.Len(uint(m))
	}
	st := make([][]int, max(K, 1))
	for k := range st {
		st[k] = make([]int, max(m, 0))
	}
	for i := 0; i < m; i++ {
		st[0][i] = zeros[i][1] + zeros[i+1][1]
	}
	for k := 1; k < K; k++ {
		for i := 0; i+(1<<k) <= m; i++ {
			st[k][i] = max(st[k-1][i], st[k-1][i+(1<<(k-1))])
		}
	}

	query := func(l, r int) int {
		if l > r || m <= 0 {
			return 0
		}
		k := bits.Len(uint(r-l+1)) - 1
		return max(st[k][l], st[k][r-(1<<k)+1])
	}

	ans := make([]int, 0, len(queries))
	for _, q := range queries {
		L, R := q[0], q[1]
		iL, iR := idx[L], idx[R]
		cntL, cntR := -1, -1
		if iL >= 0 {
			cntL = zeros[iL][1] - (L - zeros[iL][0])
		}
		if iR >= 0 {
			cntR = R - zeros[iR][0] + 1
		}
		start := iL + 1
		end := iR
		if s[R] == '0' {
			end--
		}
		best := active
		if start < end {
			best = max(best, active+query(start, end-1))
		}
		if s[L] == '0' && s[R] == '0' && iL+1 == iR {
			best = max(best, active+cntL+cntR)
		}
		add := 0
		if s[R] == '1' {
			add = 1
		}
		if s[L] == '0' && iL+1 < iR+add {
			best = max(best, active+cntL+zeros[iL+1][1])
		}
		if s[R] == '0' && iL < iR-1 {
			best = max(best, active+cntR+zeros[iR-1][1])
		}
		ans = append(ans, best)
	}
	return ans
}
```

#### Rust

```rust
impl Solution {
    pub fn max_active_sections_after_trade(s: String, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let bytes = s.as_bytes();
        let length = bytes.len();
        let total_ones = bytes.iter().filter(|byte| **byte == b'1').count() as i32;
        if !bytes.contains(&b'0') {
            return vec![total_ones; queries.len()];
        }
        let mut zero_blocks: Vec<(usize, usize)> = Vec::new();
        let mut zero_block_at_position = Vec::with_capacity(length);
        for index in 0..length {
            if bytes[index] == b'0' {
                if index > 0 && bytes[index - 1] == b'0' {
                    zero_blocks.last_mut().unwrap().1 += 1;
                } else {
                    zero_blocks.push((index, 1usize));
                }
            }
            zero_block_at_position.push(zero_blocks.len() as isize - 1);
        }
        let zero_block_count = zero_blocks.len();
        let adjacent_pair_count = zero_block_count.saturating_sub(1);
        let sparse_level_count = if adjacent_pair_count == 0 {
            0
        } else {
            usize::BITS as usize - adjacent_pair_count.leading_zeros() as usize
        };
        let mut sparse_table = vec![0; adjacent_pair_count * sparse_level_count];
        for pair_index in 0..adjacent_pair_count {
            sparse_table[pair_index] =
                (zero_blocks[pair_index].1 + zero_blocks[pair_index + 1].1) as i32;
        }
        for level in 1..sparse_level_count {
            let half_span = 1usize << (level - 1);
            let span = 1usize << level;
            for start in 0..=adjacent_pair_count - span {
                sparse_table[level * adjacent_pair_count + start] = sparse_table
                    [(level - 1) * adjacent_pair_count + start]
                    .max(sparse_table[(level - 1) * adjacent_pair_count + start + half_span]);
            }
        }
        let max_pair_sum = |left_pair: usize, right_pair: usize| -> i32 {
            let right_pair = right_pair.min(adjacent_pair_count - 1);
            if left_pair > right_pair {
                return 0;
            }
            let level =
                usize::BITS as usize - (right_pair - left_pair + 1).leading_zeros() as usize - 1;
            let span = 1usize << level;
            sparse_table[level * adjacent_pair_count + left_pair]
                .max(sparse_table[level * adjacent_pair_count + right_pair - span + 1])
        };
        queries
            .into_iter()
            .map(|query| {
                let left = query[0] as usize;
                let right = query[1] as usize;
                let left_block_index = zero_block_at_position[left];
                let right_block_index = zero_block_at_position[right];
                let left_zero_count = if left_block_index == -1 {
                    -1
                } else {
                    let block_index = left_block_index as usize;
                    zero_blocks[block_index].1 as i32 - (left - zero_blocks[block_index].0) as i32
                };
                let right_zero_count = if right_block_index == -1 {
                    -1
                } else {
                    let block_index = right_block_index as usize;
                    (right - zero_blocks[block_index].0 + 1) as i32
                };
                let first_internal_pair = left_block_index + 1;
                let last_internal_pair = (if bytes[right] == b'1' {
                    right_block_index
                } else {
                    right_block_index - 1
                }) - 1;
                let last_full_zero_block = if bytes[right] == b'1' {
                    right_block_index
                } else {
                    right_block_index - 1
                };
                let mut best_total = total_ones;
                if bytes[left] == b'0'
                    && bytes[right] == b'0'
                    && left_block_index + 1 == right_block_index
                {
                    best_total = best_total.max(total_ones + left_zero_count + right_zero_count);
                } else if first_internal_pair <= last_internal_pair {
                    best_total = best_total.max(
                        total_ones
                            + max_pair_sum(
                                first_internal_pair as usize,
                                last_internal_pair as usize,
                            ),
                    );
                }
                if bytes[left] == b'0' && left_block_index + 1 <= last_full_zero_block {
                    best_total = best_total.max(
                        total_ones
                            + left_zero_count
                            + zero_blocks[(left_block_index + 1) as usize].1 as i32,
                    );
                }
                if bytes[right] == b'0' && left_block_index < right_block_index - 1 {
                    best_total = best_total.max(
                        total_ones
                            + right_zero_count
                            + zero_blocks[(right_block_index - 1) as usize].1 as i32,
                    );
                }
                best_total
            })
            .collect()
    }
}
```

#### C#

```cs
public class Solution {
    public IList<int> MaxActiveSectionsAfterTrade(string s, int[][] queries) {
        if (s.Length == 1) {
            if (s[0] == '1') return [1];
            else return [0];
        }
        int sqrtn = (int)Math.Sqrt(s.Length);
        int[,] sparse = new int[(int)Math.Ceiling((double)s.Length/sqrtn)+1, s.Length];
        (int, int, int)[] dp = new (int, int, int)[s.Length];

        int maxTot = 0;
        int ret = 0;
        (int start, int prev, int next) = (0, 0, 0);
        int state = 0;
        for (int i=0; i<s.Length; i++) {
            char c = s[i];
            if (c == '0' && state == 0) {
                prev++;
            } else if (c == '1' && (state == 0 || state == 1) && prev != 0) {
                state = 1;
                ret++;
                dp[i] = (0, 0, 0);
            } else if (c == '0' && (state == 1 || state == 2)) {
                next++;
                state = 2;
            } else if (c == '1' && state == 2) {
                if (prev + next > maxTot) {
                    maxTot = prev + next;
                }
                state = 1;
                ret++;
                dp[i] = (0, 0, 0);
                dp[start] = (prev+next, i-next, i-1);
                while (s[start+1] == '0') {
                    start++;
                    dp[start] = (dp[start-1].Item1-1, i-next, i-1);
                }
                start = i-next;
                prev = next;
                next = 0;
            } else {
                ret++;
                dp[i] = (0, 0, 0);
                start++;
            }
            if (next == 0)
                sparse[0, i] = maxTot;
            else
                sparse[0, i] = Math.Max(maxTot, prev+next);
        }
        if (s[^1] == '0' && next != 0) {
            dp[start] = (prev+next, s.Length-next, s.Length-1);
            while (start+1 < s.Length && s[start+1] == '0') {
                start++;
                dp[start] = (dp[start-1].Item1-1, s.Length-next, s.Length-1);
            }
        }

        for (int j=1; j<sparse.GetLength(0); j++) {
            maxTot = 0;
            prev = 0;
            next = 0;
            state = 0;
            for (int i=j*sqrtn; i<s.Length; i++) {
                char c = s[i];
                if (c == '0' && state == 0) {
                    prev++;
                } else if (c == '1' && (state == 0 || state == 1) && prev != 0) {
                    state = 1;
                } else if (c == '0' && (state == 1 || state == 2)) {
                    next++;
                    state = 2;
                } else if (c == '1' && state == 2) {
                    if (prev + next > maxTot) {
                        maxTot = prev + next;
                    }
                    state = 1;
                    prev = next;
                    next = 0;
                }
                if (next == 0)
                    sparse[j, i] = maxTot;
                else
                    sparse[j, i] = Math.Max(maxTot, prev+next);
            }
        }

        int[] ans = new int[queries.Length];
        for (int i=0; i<queries.Length; i++) {
            int[] query = queries[i];
            start = query[0];
            if (start == query[1]) {
                ans[i] = ret;
                continue;
            }
            maxTot = 0;
            int end = 0;
            int mid = 0;
            while (start % sqrtn != 0 && start <= query[1]) {
                (int tot, int m, int e) = dp[start];
                if (tot > maxTot && m <= query[1]) {
                    if (e > query[1]) {
                        if (tot - (e - query[1]) > maxTot) {
                            maxTot = tot - (e - query[1]);
                            end = e;
                            mid = m;
                        }
                    } else {
                        maxTot = tot;
                        end = e;
                        mid = m;
                    }
                }
                start++;
            }

            ans[i] = maxTot;
            if (start % sqrtn == 0) {
                ans[i] = Math.Max(ans[i], sparse[start/sqrtn, query[1]]);
            }

            ans[i] += ret;
        }



        return ans;
    }
}
```

#### JavaScript

```js
/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[]}
 */
var maxActiveSectionsAfterTrade = function (s, queries) {
    const n = s.length;
    const ones_total = s.split('').filter(c => c === '1').length;

    const zero_runs = [];
    let i = 0;
    while (i < n) {
        if (s[i] === '0') {
            let start = i;
            while (i < n && s[i] === '0') i++;
            zero_runs.push([start, i - 1]);
        } else {
            i++;
        }
    }

    const pairs = [];
    for (let k = 0; k < zero_runs.length - 1; k++) {
        const [L1, R1] = zero_runs[k];
        const [L2, R2] = zero_runs[k + 1];
        pairs.push([L1, R1, L2, R2, R1 - L1 + 1 + (R2 - L2 + 1)]);
    }

    const num_pairs = pairs.length;
    const qLen = queries.length;
    const ans = [];

    if (num_pairs === 0) {
        for (let q = 0; q < qLen; q++) {
            ans.push(ones_total);
        }
        return ans;
    }

    const K = num_pairs.toString(2).length;
    const st = Array.from({ length: num_pairs }, () => new Array(K).fill(0));
    for (let j = 0; j < num_pairs; j++) {
        st[j][0] = pairs[j][4];
    }

    for (let j = 1; j < K; j++) {
        for (let idx = 0; idx <= num_pairs - (1 << j); idx++) {
            st[idx][j] = Math.max(st[idx][j - 1], st[idx + (1 << (j - 1))][j - 1]);
        }
    }

    const query_st = (L, R) => {
        if (L > R) return 0;
        const j = (R - L + 1).toString(2).length - 1;
        return Math.max(st[L][j], st[R - (1 << j) + 1][j]);
    };

    const lowerBound = (arr, val) => {
        let l = 0,
            r = arr.length;
        while (l < r) {
            const mid = (l + r) >> 1;
            if (arr[mid] >= val) r = mid;
            else l = mid + 1;
        }
        return l;
    };

    const upperBound = (arr, val) => {
        let l = 0,
            r = arr.length;
        while (l < r) {
            const mid = (l + r) >> 1;
            if (arr[mid] > val) r = mid;
            else l = mid + 1;
        }
        return l;
    };

    const R1_list = pairs.map(p => p[1]);
    const L2_list = pairs.map(p => p[2]);

    for (const [l, r] of queries) {
        const first_k = lowerBound(R1_list, l);
        const last_k = upperBound(L2_list, r) - 1;

        if (first_k > last_k) {
            ans.push(ones_total);
            continue;
        }

        let best_gain = 0;
        if (first_k === last_k) {
            const [L1, R1, L2, R2] = pairs[first_k];
            const gain = R1 - Math.max(L1, l) + 1 + (Math.min(R2, r) - L2 + 1);
            best_gain = Math.max(best_gain, gain);
        } else {
            const [L1, R1, L2, R2] = pairs[first_k];
            const gain1 = R1 - Math.max(L1, l) + 1 + (Math.min(R2, r) - L2 + 1);
            best_gain = Math.max(best_gain, gain1);

            const [L1_l, R1_l, L2_l, R2_l] = pairs[last_k];
            const gain2 = R1_l - Math.max(L1_l, l) + 1 + (Math.min(R2_l, r) - L2_l + 1);
            best_gain = Math.max(best_gain, gain2);

            if (first_k + 1 <= last_k - 1) {
                best_gain = Math.max(best_gain, query_st(first_k + 1, last_k - 1));
            }
        }
        ans.push(ones_total + best_gain);
    }
    return ans;
};
```

#### TypeScript

```ts
function maxActiveSectionsAfterTrade(s: string, queries: number[][]): number[] {
    const n = s.length;
    let ones_total = 0;
    for (let i = 0; i < n; i++) if (s[i] === '1') ones_total++;

    const zero_runs: [number, number][] = [];
    let i = 0;
    while (i < n) {
        if (s[i] === '0') {
            let start = i;
            while (i < n && s[i] === '0') i++;
            zero_runs.push([start, i - 1]);
        } else {
            i++;
        }
    }

    const pairs: [number, number, number, number, number][] = [];
    for (let k = 0; k < zero_runs.length - 1; k++) {
        const [L1, R1] = zero_runs[k];
        const [L2, R2] = zero_runs[k + 1];
        pairs.push([L1, R1, L2, R2, R1 - L1 + 1 + (R2 - L2 + 1)]);
    }

    const num_pairs = pairs.length;
    const qLen = queries.length;
    const ans: number[] = [];

    if (num_pairs === 0) {
        for (let q = 0; q < qLen; q++) {
            ans.push(ones_total);
        }
        return ans;
    }

    const K = num_pairs.toString(2).length;
    const st: number[][] = Array.from({ length: num_pairs }, () => new Array(K).fill(0));
    for (let j = 0; j < num_pairs; j++) {
        st[j][0] = pairs[j][4];
    }

    for (let j = 1; j < K; j++) {
        for (let idx = 0; idx <= num_pairs - (1 << j); idx++) {
            st[idx][j] = Math.max(st[idx][j - 1], st[idx + (1 << (j - 1))][j - 1]);
        }
    }

    const query_st = (L: number, R: number): number => {
        if (L > R) return 0;
        const j = (R - L + 1).toString(2).length - 1;
        return Math.max(st[L][j], st[R - (1 << j) + 1][j]);
    };

    const lowerBound = (arr: number[], val: number): number => {
        let l = 0,
            r = arr.length;
        while (l < r) {
            const mid = (l + r) >> 1;
            if (arr[mid] >= val) r = mid;
            else l = mid + 1;
        }
        return l;
    };

    const upperBound = (arr: number[], val: number): number => {
        let l = 0,
            r = arr.length;
        while (l < r) {
            const mid = (l + r) >> 1;
            if (arr[mid] > val) r = mid;
            else l = mid + 1;
        }
        return l;
    };

    const R1_list = pairs.map(p => p[1]);
    const L2_list = pairs.map(p => p[2]);

    for (const [l, r] of queries) {
        const first_k = lowerBound(R1_list, l);
        const last_k = upperBound(L2_list, r) - 1;

        if (first_k > last_k) {
            ans.push(ones_total);
            continue;
        }

        let best_gain = 0;
        if (first_k === last_k) {
            const [L1, R1, L2, R2] = pairs[first_k];
            const gain = R1 - Math.max(L1, l) + 1 + (Math.min(R2, r) - L2 + 1);
            best_gain = Math.max(best_gain, gain);
        } else {
            const [L1, R1, L2, R2] = pairs[first_k];
            const gain1 = R1 - Math.max(L1, l) + 1 + (Math.min(R2, r) - L2 + 1);
            best_gain = Math.max(best_gain, gain1);

            const [L1_l, R1_l, L2_l, R2_l] = pairs[last_k];
            const gain2 = R1_l - Math.max(L1_l, l) + 1 + (Math.min(R2_l, r) - L2_l + 1);
            best_gain = Math.max(best_gain, gain2);

            if (first_k + 1 <= last_k - 1) {
                best_gain = Math.max(best_gain, query_st(first_k + 1, last_k - 1));
            }
        }
        ans.push(ones_total + best_gain);
    }
    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
