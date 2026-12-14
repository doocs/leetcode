---
comments: true
difficulty: 困难
---

<!-- problem:start -->

# [4138. 产生至少 K 个峰值的最少操作次数 II 🔒](https://leetcode.cn/problems/minimum-operations-to-achieve-at-least-k-peaks-ii)

[English Version](/solution/4100-4199/4138.Minimum%20Operations%20to%20Achieve%20at%20Least%20K%20Peaks%20II/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个长度为 <code>n</code> 的&nbsp;<span data-keyword="circular-array"><strong>循环&nbsp;</strong></span>整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>如果下标 <code>i</code>&nbsp;对应的值&nbsp;<strong>严格大于&nbsp;</strong>其相邻元素，则该下标是一个&nbsp;<strong>峰值&nbsp;</strong>：</p>

<ul>
	<li>如果 <code>i &gt; 0</code>，下标 <code>i</code> 的&nbsp;<strong>前一个&nbsp;</strong>相邻元素是 <code>nums[i - 1]</code>，否则是 <code>nums[n - 1]</code>。</li>
	<li>如果 <code>i &lt; n - 1</code>，下标 <code>i</code> 的&nbsp;<strong>后一个&nbsp;</strong>相邻元素是 <code>nums[i + 1]</code>，否则是 <code>nums[0]</code>。</li>
</ul>

<p>你可以执行以下操作&nbsp;<strong>任意&nbsp;</strong>次数：</p>

<ul>
	<li>选择任意下标 <code>i</code> 并将 <code>nums[i]</code> <strong>增加</strong>&nbsp;或 <strong>减少</strong> 1。</li>
</ul>

<p>返回使数组包含&nbsp;<strong>至少</strong> <code>k</code> 个峰值所需的&nbsp;<strong>最小&nbsp;</strong>操作数。如果不可能，返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,6,9,6,2], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>为了达到至少 <code>k = 2</code> 个峰值，我们可以将 <code>nums[2] = 9</code> 减少到 5。</li>
	<li>经过这些操作后，<code>nums[1] = 6</code> 严格大于其相邻元素 <code>nums[0] = 1</code> 和 <code>nums[2] = 5</code>。</li>
	<li>同时，<code>nums[3] = 6</code> 严格大于其相邻元素 <code>nums[4] = 2</code> 和 <code>nums[2] = 5</code>。</li>
	<li>因此，所需的最小操作次数为 4。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,1,2], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>为了达到至少 <code>k = 1</code> 个峰值，我们可以将 <code>nums[2] = 2</code> 增加到 3。</li>
	<li>经过此操作后，<code>nums[2] = 3</code> 严格大于其相邻元素 <code>nums[0] = 2</code> 和 <code>nums[1] = 1</code>。</li>
	<li>因此，所需的最小操作次数为 1。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,7,3], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>在此数组中无法实现包含至少 <code>k = 2</code> 个峰值。因此，返回 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 100</code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k &lt;= n</code></li>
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
