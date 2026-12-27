---
comments: true
difficulty: 困难
rating: 2401
source: 第 533 场周赛 Q4
---

<!-- problem:start -->

# [4151. 子数组极值比之和 IV](https://leetcode.cn/problems/sum-of-subarray-extremum-ratios-iv)

[English Version](/solution/4100-4199/4151.Sum%20of%20Subarray%20Extremum%20Ratios%20IV/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个由 <strong>互不相同</strong> 的整数组成的数组 <code>nums</code>。</p>

<p>对于一个 <strong>子数组</strong>，记：</p>

<ul>
	<li><code>mx</code> 为该子数组的 <strong>最大值</strong>。</li>
	<li><code>mn</code> 为该子数组的 <strong>最小值</strong>。</li>
</ul>

<p>子数组的 <strong>极值比</strong> 定义为 <code>mx / mn</code>，其中除法结果 <strong>向下取整</strong>。例如，<code>4 / 3 = 1</code>，<code>13 / 5 = 2</code>。</p>

<p>返回 <code>nums</code> 的所有子数组的 <strong>极值比</strong> 之和。</p>

<p><strong>子数组</strong> 是数组中一段连续且非空的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,5,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black; text-align: center;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">元素</th>
			<th style="border: 1px solid black;">最大值</th>
			<th style="border: 1px solid black;">最小值</th>
			<th style="border: 1px solid black;">极值比</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0..0]</td>
			<td style="border: 1px solid black;">[2]</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2 / 2 = 1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0..1]</td>
			<td style="border: 1px solid black;">[2, 5]</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">5 / 2 = 2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0..2]</td>
			<td style="border: 1px solid black;">[2, 5, 3]</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">5 / 2 = 2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[1..1]</td>
			<td style="border: 1px solid black;">[5]</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">5 / 5 = 1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[1..2]</td>
			<td style="border: 1px solid black;">[5, 3]</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">5 / 3 = 1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[2..2]</td>
			<td style="border: 1px solid black;">[3]</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">3 / 3 = 1</td>
		</tr>
	</tbody>
</table>

<p>这 6 个子数组的极值比之和为 <code>1 + 2 + 2 + 1 + 1 + 1 = 8</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,10]</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black; text-align: center;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">元素</th>
			<th style="border: 1px solid black;">最大值</th>
			<th style="border: 1px solid black;">最小值</th>
			<th style="border: 1px solid black;">极值比</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0..0]</td>
			<td style="border: 1px solid black;">[2]</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2 / 2 = 1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0..1]</td>
			<td style="border: 1px solid black;">[2, 10]</td>
			<td style="border: 1px solid black;">10</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">10 / 2 = 5</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[1..1]</td>
			<td style="border: 1px solid black;">[10]</td>
			<td style="border: 1px solid black;">10</td>
			<td style="border: 1px solid black;">10</td>
			<td style="border: 1px solid black;">10 / 10 = 1</td>
		</tr>
	</tbody>
</table>

<p>这 3 个子数组的极值比之和为 <code>1 + 5 + 1 = 7</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>唯一的子数组是 <code>[1]</code>，其极值比为 <code>1 / 1 = 1</code>。因此，答案为 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>nums</code> 中的所有整数 <strong>互不相同</strong>。</li>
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
