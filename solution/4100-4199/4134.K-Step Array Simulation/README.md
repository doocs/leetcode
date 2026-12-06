---
comments: true
difficulty: 简单
---

<!-- problem:start -->

# [4134. K 步数组仿真](https://leetcode.cn/problems/k-step-array-simulation)

[English Version](/solution/4100-4199/4134.K-Step%20Array%20Simulation/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>初始时，<code>updated</code> 是 <code>nums</code> 的一个副本。</p>

<p>每一步都根据 <code>nums</code> 修改 <code>updated</code>。对于每个下标 <code>i</code>，分别应用以下规则：</p>

<ul>
	<li>如果 <code>i &gt; 0</code> 且 <code>nums[i] &gt; nums[i - 1]</code>，则将 <code>updated[i]</code> 加 1。</li>
	<li>如果 <code>i &lt; n - 1</code> 且 <code>nums[i] &lt;= nums[i + 1]</code>，则将 <code>updated[i]</code> 减 1。</li>
</ul>

<p>所有更新都 <strong>同时</strong> 进行，每一处的变化都仅根据当前数组 <code>nums</code> 中的值确定。</p>

<p>计算出当前步骤的 <code>updated</code> 数组后，令 <code>nums = updated</code>，供下一步使用。</p>

<p>返回 <strong>恰好</strong> 执行 <code>k</code> 步后的 <code>nums</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,2,4,2], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">[3,0,2,5,2]</span></p>

<p><strong>解释：</strong></p>

<p>初始时，<code>updated = nums = [3, 1, 2, 4, 2]</code>。第 1 步的更新如下：</p>

<table style="border: 1px solid black; text-align: center;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">nums[i]</th>
			<th style="border: 1px solid black;">nums[i] &gt; nums[i - 1]</th>
			<th style="border: 1px solid black;">nums[i] &lt;= nums[i + 1]</th>
			<th style="border: 1px solid black;">变化量</th>
			<th style="border: 1px solid black;">updated[i]</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">无左侧相邻元素</td>
			<td style="border: 1px solid black;">False</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">False</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">-1</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">(+1) + (-1) = 0</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">False</td>
			<td style="border: 1px solid black;">+1</td>
			<td style="border: 1px solid black;">5</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">False</td>
			<td style="border: 1px solid black;">无右侧相邻元素</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>

<p>第 1 步结束后，<code>nums = updated = [3, 0, 2, 5, 2]</code>。由于 <code>k = 1</code>，返回 <code>[3, 0, 2, 5, 2]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,2,2], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">[-1,-1,2,2]</span></p>

<p><strong>解释：</strong></p>

<p>初始时，<code>updated = nums = [1, 1, 2, 2]</code>。第 1 步的更新如下：</p>

<table style="border: 1px solid black; text-align: center;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">nums[i]</th>
			<th style="border: 1px solid black;">nums[i] &gt; nums[i - 1]</th>
			<th style="border: 1px solid black;">nums[i] &lt;= nums[i + 1]</th>
			<th style="border: 1px solid black;">变化量</th>
			<th style="border: 1px solid black;">updated[i]</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">无左侧相邻元素</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">-1</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">False</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">-1</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">(+1) + (-1) = 0</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">False</td>
			<td style="border: 1px solid black;">无右侧相邻元素</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>

<p>第 1 步结束后，<code>nums = updated = [0, 0, 2, 2]</code>。第 2 步的更新如下：</p>

<table style="border: 1px solid black; text-align: center;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">nums[i]</th>
			<th style="border: 1px solid black;">nums[i] &gt; nums[i - 1]</th>
			<th style="border: 1px solid black;">nums[i] &lt;= nums[i + 1]</th>
			<th style="border: 1px solid black;">变化量</th>
			<th style="border: 1px solid black;">updated[i]</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">无左侧相邻元素</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">-1</td>
			<td style="border: 1px solid black;">-1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">False</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">-1</td>
			<td style="border: 1px solid black;">-1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">(+1) + (-1) = 0</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">False</td>
			<td style="border: 1px solid black;">无右侧相邻元素</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>

<p>第 2 步结束后，<code>nums = updated = [-1, -1, 2, 2]</code>。由于 <code>k = 2</code>，返回 <code>[-1, -1, 2, 2]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= 100</code></li>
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
