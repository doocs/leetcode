---
comments: true
difficulty: 中等
---

<!-- problem:start -->

# [4135. 到达目标单元格的最少步数](https://leetcode.cn/problems/minimum-steps-to-target-cell)

[English Version](/solution/4100-4199/4135.Minimum%20Steps%20to%20Target%20Cell/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个大小为 <code>m × n</code> 的二维整数数组 <code>grid</code> 和一个长度为 2 的整数数组 <code>target</code>，其中 <code>target = [tr, tc]</code> 表示目标单元格。</p>

<p>每个单元格 <code>(r, c)</code> 都有四个方向：<strong>上</strong>、<strong>下</strong>、<strong>左</strong>和<strong>右</strong>。<strong>开放方向</strong>表示可以穿过单元格在该方向上的边，封闭方向则无法通行。这些方向由一个 4 位整数掩码 <code>grid[r][c]</code> 定义，其中置位表示对应方向开放：</p>

<table border="1px solid black">
	<thead>
		<tr>
			<th>位下标</th>
			<th>值</th>
			<th>方向</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>0</td>
			<td>1</td>
			<td>上</td>
		</tr>
		<tr>
			<td>1</td>
			<td>2</td>
			<td>右</td>
		</tr>
		<tr>
			<td>2</td>
			<td>4</td>
			<td>下</td>
		</tr>
		<tr>
			<td>3</td>
			<td>8</td>
			<td>左</td>
		</tr>
	</tbody>
</table>

<p>你可以沿开放方向从一个单元格移动到相邻单元格。对于任意两个相邻单元格，它们的公共边在两个单元格中要么都开放，要么都封闭。</p>

<p>你只能从具有朝向网格外部的开放方向的边界单元格进入网格。进入网格或在相邻单元格之间移动一次，均计为 1 步。</p>

<p>返回到达单元格 <code>target</code> 所需的 <strong>最少</strong> 步数。如果无法到达，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4135.Minimum%20Steps%20to%20Target%20Cell/images/4803_1_fix3.png" style="height: 250px; width: 324px;" />​​​​​​​</p>

<p><strong>输入：</strong> <span class="example-io">grid = [[3,12,0],[0,3,8]], target = [1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>路径上相关单元格的开放方向如下：</p>

<ul>
	<li><code>grid[0][0] = 3 (0011)</code> → 上、右。由于第 0 行位于网格的上边界，向上的开放方向朝向网格外部，因此可以从这里进入。</li>
	<li><code>grid[0][1] = 12 (1100)</code> → 下、左。</li>
	<li><code>grid[1][1] = 3 (0011)</code> → 上、右。</li>
	<li><code>grid[1][2] = 8 (1000)</code> → 左。</li>
</ul>

<p>到达 <code>target = [1, 2]</code> 的最优路径如下：</p>

<ol>
	<li>从网格外部穿过单元格 <code>(0, 0)</code> 开放的上边进入该单元格（1 步）。</li>
	<li>向右移动到单元格 <code>(0, 1)</code>（1 步）。</li>
	<li>向下移动到单元格 <code>(1, 1)</code>（1 步）。</li>
	<li>向右移动到单元格 <code>(1, 2)</code>（1 步）。</li>
</ol>

<p>因此，答案为 4。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4135.Minimum%20Steps%20to%20Target%20Cell/images/4803_2_fix.png" style="height: 200px; width: 230px;" />​​​​​​​</p>

<p><strong>输入：</strong> <span class="example-io">grid = [[6,12],[3,9]], target = [1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>各单元格的开放方向如下：</p>

<ul>
	<li><code>grid[0][0] = 6 (0110)</code> → 右、下。</li>
	<li><code>grid[0][1] = 12 (1100)</code> → 下、左。</li>
	<li><code>grid[1][0] = 3 (0011)</code> → 上、右。</li>
	<li><code>grid[1][1] = 9 (1001)</code> → 上、左。</li>
</ul>

<p>所有开放方向都通向相邻单元格，没有任何开放方向朝向网格外部。由于没有合法的入口，无法到达目标单元格。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1]], target = [0,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>单元格 <code>(0, 0)</code> 的值为 1（向上开放）。由于第 0 行位于网格的上边界，这个方向朝向网格外部。直接进入该单元格，只需 1 步即可到达目标。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == grid.length, n == grid[i].length &lt;= 1000</code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= grid[r][c] &lt;= 15</code></li>
	<li><code>target = [tr, tc]</code></li>
	<li><code>0 &lt;= tr &lt; m</code></li>
	<li><code>0 &lt;= tc &lt; n</code></li>
	<li>对于任意两个相邻单元格，它们的公共边在两个单元格中要么都开放，要么都封闭。</li>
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
