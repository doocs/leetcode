---
comments: true
difficulty: 困难
---

<!-- problem:start -->

# [4124. 构造山脉数组的最少操作次数 II 🔒](https://leetcode.cn/problems/minimum-operations-to-make-mountain-array-ii)

[English Version](/solution/4100-4199/4124.Minimum%20Operations%20to%20Make%20Mountain%20Array%20II/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给定一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>在一次操作中，你可以将 <code>nums</code> 中的任意一个元素&nbsp;<strong>增加</strong>或<strong>减少</strong> 1。元素&nbsp;<strong>不要求&nbsp;</strong>始终保持为&nbsp;<strong>正数</strong>。</p>

<p>如果存在一个下标 <code>peak</code>，满足 <code>0 &lt; peak &lt; n - 1</code>，并且：</p>

<ul>
	<li><code>nums[0] &lt; nums[1] &lt; ... &lt; nums[peak]</code></li>
	<li><code>nums[peak] &gt; nums[peak + 1] &gt; ... &gt; nums[n - 1]</code></li>
</ul>

<p>则称该数组为&nbsp;<strong>山脉数组</strong>。</p>

<p>返回将 <code>nums</code> 转换为山脉数组所需的&nbsp;<strong>最少&nbsp;</strong>操作次数。如果无法转换，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的操作方式如下：</p>

<ul>
	<li>将 <code>nums[1]</code> 增加 1，并将 <code>nums[2]</code> 减少 1。</li>
	<li>得到的数组为 <code>[2, 3, 2]</code>，它是一个峰值下标为 <code>peak = 1</code> 的山脉数组。</li>
	<li>因此，总操作次数为 <code>1 + 1 = 2</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,2,5,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的操作方式如下：</p>

<ul>
	<li>将 <code>nums[0]</code> 减少 1，共执行三次，使其变为 0。</li>
	<li>得到的数组为 <code>[0, 1, 2, 5, 4]</code>，它是一个峰值下标为 <code>peak = 3</code> 的山脉数组。</li>
	<li>因此，总操作次数为 3。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,7,7,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的操作方式如下：</p>

<ul>
	<li>将 <code>nums[1]</code> 减少 1。</li>
	<li>得到的数组为 <code>[5, 6, 7, 4]</code>，它是一个峰值下标为 <code>peak = 2</code> 的山脉数组。</li>
	<li>因此，总操作次数为 1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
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
