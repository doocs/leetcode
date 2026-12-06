---
comments: true
difficulty: 困难
rating: 2019
source: 第 530 场周赛 Q4
---

<!-- problem:start -->

# [4128. 查询子数组加权和](https://leetcode.cn/problems/weighted-range-sum-queries)

[English Version](/solution/4100-4199/4128.Weighted%20Range%20Sum%20Queries/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个二维整数数组 <code>queries</code>。</p>

<p>按顺序处理这些查询：</p>

<ul>
	<li><code>[1, idx<sub>i</sub>, val<sub>i</sub>]</code>：将 <code>nums[idx<sub>i</sub>]</code> 设置为 <code>val<sub>i</sub></code>。</li>
	<li><code>[2, l<sub>i</sub>, r<sub>i</sub>]</code>：计算从 <code>l<sub>i</sub></code> 到 <code>r<sub>i</sub></code>（闭区间）的&nbsp;<strong>子数组&nbsp;</strong>的&nbsp;<strong>加权和&nbsp;</strong>：<br />
	<code>nums[l<sub>i</sub>] + 2 * nums[l<sub>i</sub> + 1] + ... + (r<sub>i</sub> - l<sub>i</sub> + 1) * nums[r<sub>i</sub>]</code>。</li>
</ul>

<p>返回一个整数数组，按顺序包含所有类型 2 查询的结果。</p>

<p><strong>子数组&nbsp;</strong>是数组中连续的&nbsp;<strong>非空&nbsp;</strong>元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,3,4,5], queries = [[2,0,2],[1,2,6],[2,1,3],[2,3,4]]</span></p>

<p><strong>输出:</strong> <span class="example-io">[14,26,14]</span></p>

<p><strong>解释:</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">queries[i]</th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">nums</th>
			<th style="border: 1px solid black;">结果</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[2, 0, 2]</td>
			<td style="border: 1px solid black;">1*1 + 2*2 + 3*3 = 14</td>
			<td style="border: 1px solid black;">[1, 2, 3, 4, 5]</td>
			<td style="border: 1px solid black;">14</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[1, 2, 6]</td>
			<td style="border: 1px solid black;">更新 nums[2] = 6</td>
			<td style="border: 1px solid black;">[1, 2, 6, 4, 5]</td>
			<td style="border: 1px solid black;">-</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[2, 1, 3]</td>
			<td style="border: 1px solid black;">1*2 + 2*6 + 3*4 = 26</td>
			<td style="border: 1px solid black;">[1, 2, 6, 4, 5]</td>
			<td style="border: 1px solid black;">26</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">[2, 3, 4]</td>
			<td style="border: 1px solid black;">1*4 + 2*5 = 14</td>
			<td style="border: 1px solid black;">[1, 2, 6, 4, 5]</td>
			<td style="border: 1px solid black;">14</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>answer = [14, 26, 14]</code>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [10,20], queries = [[1,0,5],[1,1,15]]</span></p>

<p><strong>输出:</strong> <span class="example-io">[]</span></p>

<p><strong>解释:</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">queries[i]</th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">nums</th>
			<th style="border: 1px solid black;">结果</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[1, 0, 5]</td>
			<td style="border: 1px solid black;">更新 nums[0] = 5</td>
			<td style="border: 1px solid black;">[5, 20]</td>
			<td style="border: 1px solid black;">-</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[1, 1, 15]</td>
			<td style="border: 1px solid black;">更新 nums[1] = 15</td>
			<td style="border: 1px solid black;">[5, 15]</td>
			<td style="border: 1px solid black;">-</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>answer = []</code>。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,3,3,6], queries = [[2,0,3],[2,3,3],[1,3,4],[2,0,3],[2,1,3]]</span></p>

<p><strong>输出:</strong> <span class="example-io">[41,6,33,21]</span></p>

<p><strong>解释:</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">queries[i]</th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">nums</th>
			<th style="border: 1px solid black;">结果</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[2, 0, 3]</td>
			<td style="border: 1px solid black;">1*2 + 2*3 + 3*3 + 4*6 = 41</td>
			<td style="border: 1px solid black;">[2, 3, 3, 6]</td>
			<td style="border: 1px solid black;">41</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[2, 3, 3]</td>
			<td style="border: 1px solid black;">1*6 = 6</td>
			<td style="border: 1px solid black;">[2, 3, 3, 6]</td>
			<td style="border: 1px solid black;">6</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[1, 3, 4]</td>
			<td style="border: 1px solid black;">更新 nums[3] = 4</td>
			<td style="border: 1px solid black;">[2, 3, 3, 4]</td>
			<td style="border: 1px solid black;">-</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">[2, 0, 3]</td>
			<td style="border: 1px solid black;">1*2 + 2*3 + 3*3 + 4*4 = 33</td>
			<td style="border: 1px solid black;">[2, 3, 3, 4]</td>
			<td style="border: 1px solid black;">33</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">[2, 1, 3]</td>
			<td style="border: 1px solid black;">1*3 + 2*3 + 3*4 = 21</td>
			<td style="border: 1px solid black;">[2, 3, 3, 4]</td>
			<td style="border: 1px solid black;">21</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>answer = [41, 6, 33, 21]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i] = [1, idx<sub>i</sub>, val<sub>i</sub>]</code> 或 <code>queries[i] = [2, l<sub>i</sub>, r<sub>i</sub>]</code></li>
	<li><code>0 &lt;= idx<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>1 &lt;= val<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt;= n - 1</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一

<!-- tabs:start -->

#### Python3

```python

```

#### Java

```java

```

#### C++

```cpp

```

#### Go

```go

```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
