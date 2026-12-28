---
comments: true
difficulty: 中等
---

<!-- problem:start -->

# [4155. 按位与等于 GCD 的子数组数目 I](https://leetcode.cn/problems/number-of-subarrays-with-bitwise-and-equal-to-gcd-i)

[English Version](/solution/4100-4199/4155.Number%20of%20Subarrays%20With%20Bitwise%20AND%20Equal%20to%20GCD%20I/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数数组 <code>nums</code>。</p>

<p>返回 <code>nums</code> 的 <strong>子数组</strong> <code>a</code> 的数目，其中 <code>a</code> 中所有元素的 <strong>按位与</strong><strong>等于</strong> <code>gcd(a)</code>。</p>

<p><strong>子数组</strong> 是数组中一段连续的<strong>非空</strong>元素序列。若两个子数组的起始下标或结束下标不同，则它们 <strong>不同</strong>。</p>

<p><code>gcd(a)</code> 表示数组 <code>a</code> 中所有元素的 <strong>最大公约数</strong>。</p>
<p>&nbsp;</p>
<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,6,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>以下子数组的按位与与最大公约数相等：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse">
	<thead>
		<tr>
			<th style="text-align:center;">子数组</th>
			<th style="text-align:center;">按位与</th>
			<th style="text-align:center;">最大公约数</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">[2]</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">2</td>
		</tr>
		<tr>
			<td style="text-align:center;">[6]</td>
			<td style="text-align:center;">6</td>
			<td style="text-align:center;">6</td>
		</tr>
		<tr>
			<td style="text-align:center;">[3]</td>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">3</td>
		</tr>
		<tr>
			<td style="text-align:center;">[2, 6]</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">2</td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 4。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>以下子数组的按位与与最大公约数相等：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse">
	<thead>
		<tr>
			<th style="text-align:center;">子数组</th>
			<th style="text-align:center;">按位与</th>
			<th style="text-align:center;">最大公约数</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">[1]</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">[3]</td>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">3</td>
		</tr>
		<tr>
			<td style="text-align:center;">[7]</td>
			<td style="text-align:center;">7</td>
			<td style="text-align:center;">7</td>
		</tr>
		<tr>
			<td style="text-align:center;">[1, 3]</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">[1, 3, 7]</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 5。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,4,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>由于所有元素都相等，每个子数组的按位与和最大公约数都为 4。因此，答案是 6。</p>
</div>

<p>&nbsp;</p>
<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：枚举右端点

<!-- thinking:start -->

> **思考**
>
> $n$ 达到 $10^5$，枚举全部子数组再分别计算按位与和最大公约数，复杂度至少是 $O(n^2)$，无法通过。
>
> 固定右端点后，左端点向左移动时，按位与只会丢掉二进制位，最多变化 $O(\log M)$ 次；最大公约数每次都变成原来的约数，最多也只变化 $O(\log M)$ 次。因此以同一位置结尾的子数组，不同的按位与与最大公约数二元组只有 $O(\log M)$ 个。
>
> 把上一右端点的这些二元组连同出现次数保存下来。加入当前元素后，每组都可以直接更新按位与和最大公约数；若相邻两组更新后结果相同，就把计数合并。当前元素自身构成的单元素子数组单独加入。
>
> 扫描更新后的各组，把按位与等于最大公约数的计数累加进答案，再把这份列表滚到下一个右端点。

<!-- thinking:end -->

我们枚举子数组的右端点，并用列表 $\textit{pre}$ 保存以上一个位置结尾的子数组信息。列表中每个元素是三元组 $(v, g, \textit{cnt})$，其中 $v$ 是按位与， $g$ 是最大公约数，而 $\textit{cnt}$ 是具有相同二元组 $(v, g)$ 的子数组个数。相邻且二元组相同的子数组已经合并。

当右端点移动到当前位置时，记 $x$ 为当前元素。先把单元素子数组 $[x]$ 写入新列表 $\textit{cur}$，即 $(x, x, 1)$。然后遍历 $\textit{pre}$ 中的每个三元组，令 $v \leftarrow v \& x$， $g \leftarrow \gcd(g, x)$。若更新后的 $(v, g)$ 与 $\textit{cur}$ 末尾相同，就把 $\textit{cnt}$ 累加到末尾；否则把新三元组追加到 $\textit{cur}$。

处理完以当前位置结尾的全部子数组后，遍历 $\textit{cur}$，把所有满足 $v = g$ 的 $\textit{cnt}$ 加入答案。最后令 $\textit{pre} = \textit{cur}$，继续处理下一个右端点。

时间复杂度 $O(n \log M)$，空间复杂度 $O(\log M)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组中元素的最大值。以每个位置结尾时，不同的按位与与最大公约数二元组个数为 $O(\log M)$。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def countSubarrays(self, nums: list[int]) -> int:
        ans = 0
        pre = []
        for x in nums:
            cur = [(x, x, 1)]
            for v, g, cnt in pre:
                v &= x
                g = gcd(g, x)
                if cur[-1][0] == v and cur[-1][1] == g:
                    cur[-1] = (v, g, cur[-1][2] + cnt)
                else:
                    cur.append((v, g, cnt))
            for v, g, cnt in cur:
                if v == g:
                    ans += cnt
            pre = cur
        return ans
```

#### Java

```java
class Solution {
    public long countSubarrays(int[] nums) {
        long ans = 0;
        List<long[]> pre = new ArrayList<>();
        for (int x : nums) {
            List<long[]> cur = new ArrayList<>();
            cur.add(new long[] {x, x, 1});
            for (long[] p : pre) {
                long v = p[0] & x;
                long g = gcd(p[1], x);
                long cnt = p[2];
                long[] last = cur.get(cur.size() - 1);
                if (last[0] == v && last[1] == g) {
                    last[2] += cnt;
                } else {
                    cur.add(new long[] {v, g, cnt});
                }
            }
            for (long[] p : cur) {
                if (p[0] == p[1]) {
                    ans += p[2];
                }
            }
            pre = cur;
        }
        return ans;
    }

    private long gcd(long a, long b) {
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }
}
```

#### C++

```cpp
class Solution {
public:
    long long countSubarrays(vector<int>& nums) {
        long long ans = 0;
        vector<array<long long, 3>> pre;
        for (int x : nums) {
            vector<array<long long, 3>> cur;
            cur.push_back({x, x, 1});
            for (auto& p : pre) {
                long long v = p[0] & x;
                long long g = gcd(p[1], (long long) x);
                long long cnt = p[2];
                auto& last = cur.back();
                if (last[0] == v && last[1] == g) {
                    last[2] += cnt;
                } else {
                    cur.push_back({v, g, cnt});
                }
            }
            for (auto& p : cur) {
                if (p[0] == p[1]) {
                    ans += p[2];
                }
            }
            pre = move(cur);
        }
        return ans;
    }
};
```

#### Go

```go
func countSubarrays(nums []int) int64 {
	type State struct {
		v, g, cnt int64
	}
	gcd := func(a, b int64) int64 {
		for b != 0 {
			a, b = b, a%b
		}
		return a
	}
	var ans int64
	pre := []State{}
	for _, x := range nums {
		cur := []State{{int64(x), int64(x), 1}}
		for _, p := range pre {
			v := p.v & int64(x)
			g := gcd(p.g, int64(x))
			last := &cur[len(cur)-1]
			if last.v == v && last.g == g {
				last.cnt += p.cnt
			} else {
				cur = append(cur, State{v, g, p.cnt})
			}
		}
		for _, p := range cur {
			if p.v == p.g {
				ans += p.cnt
			}
		}
		pre = cur
	}
	return ans
}
```

#### TypeScript

```ts
function countSubarrays(nums: number[]): number {
    let ans = 0;
    let pre: [number, number, number][] = [];
    const gcd = (a: number, b: number): number => {
        while (b) {
            [a, b] = [b, a % b];
        }
        return a;
    };
    for (const x of nums) {
        const cur: [number, number, number][] = [[x, x, 1]];
        for (const [v, g, cnt] of pre) {
            const a = v & x;
            const b = gcd(g, x);
            const last = cur[cur.length - 1];
            if (last[0] === a && last[1] === b) {
                last[2] += cnt;
            } else {
                cur.push([a, b, cnt]);
            }
        }
        for (const [v, g, cnt] of cur) {
            if (v === g) {
                ans += cnt;
            }
        }
        pre = cur;
    }
    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
