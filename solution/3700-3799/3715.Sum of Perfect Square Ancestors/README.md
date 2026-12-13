---
comments: true
difficulty: 困难
rating: 2235
source: 第 471 场周赛 Q4
tags:
    - 树
    - 深度优先搜索
    - 数组
    - 哈希表
    - 数学
    - 计数
    - 数论
---

<!-- problem:start -->

# [3715. 完全平方数的祖先个数总和](https://leetcode.cn/problems/sum-of-perfect-square-ancestors)

[English Version](/solution/3700-3799/3715.Sum%20of%20Perfect%20Square%20Ancestors/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数 <code>n</code>，以及一棵以节点 0 为根、包含 <code>n</code> 个节点（编号从 0 到 <code>n - 1</code>）的无向树。该树由一个长度为 <code>n - 1</code> 的二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示在节点 <code>u<sub>i</sub></code> 与节点 <code>v<sub>i</sub></code> 之间有一条无向边。</p>

<p>同时给你一个整数数组 <code>nums</code>，其中 <code>nums[i]</code> 是分配给节点 <code>i</code> 的正整数。</p>

<p>定义值 <code>t<sub>i</sub></code> 为：节点 <code>i</code> 的&nbsp;<strong>祖先&nbsp;</strong>节点中，满足乘积 <code>nums[i] * nums[ancestor]</code> 为&nbsp;<strong>完全平方数&nbsp;</strong>的祖先个数。</p>

<p>请返回所有节点 <code>i</code>（范围为 <code>[1, n - 1]</code>）的 <code>t<sub>i</sub></code> 之和。</p>

<p><strong>说明</strong>：</p>

<ul>
	<li>在有根树中，节点 <code>i</code> 的<strong>祖先</strong>是指从节点 <code>i</code> 到根节点 0 的路径上、<strong>不包括</strong> <code>i</code> 本身的所有节点。</li>
	<li><strong>完全平方数</strong>是可以表示为某个整数与其自身乘积的数，例如 <code>1、4、9、16</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[1,2]], nums = [2,8,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code><strong>i</strong></code></th>
			<th style="border: 1px solid black;"><strong>祖先</strong></th>
			<th style="border: 1px solid black;"><code><strong>nums[i] * nums[ancestor]</strong></code></th>
			<th style="border: 1px solid black;">平方数检查</th>
			<th style="border: 1px solid black;"><code><strong>t<sub>i</sub></strong></code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[0]</td>
			<td style="border: 1px solid black;"><code>nums[1] * nums[0] = 8 * 2 = 16</code></td>
			<td style="border: 1px solid black;">16 是完全平方数</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[1, 0]</td>
			<td style="border: 1px solid black;"><code>nums[2] * nums[1] = 2 * 8 = 16</code><br />
			<code>nums[2] * nums[0] = 2 * 2 = 4</code></td>
			<td style="border: 1px solid black;">4 和 16 都是完全平方数</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>

<p>因此，所有非根节点的有效祖先配对总数为 <code>1 + 2 = 3</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[0,2]], nums = [1,2,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code><strong>i</strong></code></th>
			<th style="border: 1px solid black;"><strong>祖先</strong></th>
			<th style="border: 1px solid black;"><code><strong>nums[i] * nums[ancestor]</strong></code></th>
			<th style="border: 1px solid black;">平方数检查</th>
			<th style="border: 1px solid black;"><code><strong>t<sub>i</sub></strong></code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[0]</td>
			<td style="border: 1px solid black;"><code>nums[1] * nums[0] = 2 * 1 = 2</code></td>
			<td style="border: 1px solid black;">2 <strong>不是</strong> 完全平方数</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[0]</td>
			<td style="border: 1px solid black;"><code>nums[2] * nums[0] = 4 * 1 = 4</code></td>
			<td style="border: 1px solid black;">4 是完全平方数</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p data-end="996" data-start="929">因此，所有非根节点的有效祖先配对总数为 1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, edges = [[0,1],[0,2],[1,3]], nums = [1,2,9,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><strong>祖先</strong></th>
			<th style="border: 1px solid black;"><code><strong>nums[i] * nums[ancestor]</strong></code></th>
			<th style="border: 1px solid black;">平方数检查</th>
			<th style="border: 1px solid black;"><code><strong>t<sub>i</sub></strong></code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[0]</td>
			<td style="border: 1px solid black;"><code>nums[1] * nums[0] = 2 * 1 = 2</code></td>
			<td style="border: 1px solid black;">2 <strong>不是</strong> 完全平方数</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[0]</td>
			<td style="border: 1px solid black;"><code>nums[2] * nums[0] = 9 * 1 = 9</code></td>
			<td style="border: 1px solid black;">9 是完全平方数</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">[1, 0]</td>
			<td style="border: 1px solid black;"><code>nums[3] * nums[1] = 4 * 2 = 8</code><br />
			<code>nums[3] * nums[0] = 4 * 1 = 4</code></td>
			<td style="border: 1px solid black;">只有 4 是完全平方数</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p>因此，所有非根节点的有效祖先配对总数为 <code>0 + 1 + 1 = 2</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>nums.length == n</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li>输入保证 <code>edges</code> 表示一棵有效的树。</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一

<!-- thinking:start -->

> **思考**
>
> $n\le 10^5$，不能对每个点向上暴力跳祖先。 $\textit{nums}[i]\cdot \textit{nums}[\textit{anc}]$ 为完全平方，当且仅当二者去掉平方因子后的核相同。树上 DFS 时用哈希表维护根到当前点的核出现次数，进入子树时累加、回溯时撤销。

<!-- thinking:end -->

<!-- tabs:start -->

#### Python3

```python

```

#### Java

```java

```

#### C++

```cpp
class Solution {
public:
    long long sumOfAncestors(int n, vector<vector<int>>& edges, vector<int>& nums) {
        const int m = 100000;
        spf.resize(m + 1);
        for (int i = 1; i <= m; ++i) {
            spf[i] = i;
        }
        for (int i = 2; i * i <= m; ++i) {
            if (spf[i] != i) {
                continue;
            }
            for (int j = i * i; j <= m; j += i) {
                if (spf[j] == j) {
                    spf[j] = i;
                }
            }
        }
        for (int i = 0; i < n; ++i) {
            nums[i] = shrink(nums[i]);
        }
        g.assign(n, {});
        for (const auto& e : edges) {
            g[e[0]].push_back(e[1]);
            g[e[1]].push_back(e[0]);
        }
        freq.clear();
        ans = 0;
        dfs(0, -1, nums);
        return ans;
    }

private:
    vector<int> spf;
    vector<vector<int>> g;
    unordered_map<int, int> freq;
    long long ans = 0;

    int shrink(int x) {
        int res = 1;
        while (x > 1) {
            int p = spf[x];
            int cnt = 0;
            while (x % p == 0) {
                x /= p;
                ++cnt;
            }
            if (cnt % 2) {
                res *= p;
            }
        }
        return res;
    }

    void dfs(int i, int fa, vector<int>& nums) {
        ans += freq[nums[i]];
        ++freq[nums[i]];
        for (int j : g[i]) {
            if (j != fa) {
                dfs(j, i, nums);
            }
        }
        --freq[nums[i]];
    }
};
```

#### Go

```go

```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
