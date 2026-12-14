---
comments: true
difficulty: 中等
---

<!-- problem:start -->

# [4141. 质数差的最长子序列 II](https://leetcode.cn/problems/longest-subsequence-with-prime-differences-ii)

[English Version](/solution/4100-4199/4141.Longest%20Subsequence%20With%20Prime%20Differences%20II/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果 <code>nums</code> 的一个&nbsp;<strong>子序列&nbsp;</strong>中每一对&nbsp;<strong>相邻&nbsp;</strong>元素之间的&nbsp;<strong>绝对&nbsp;</strong>差值都是一个&nbsp;<strong>质数 </strong>，那么称它为 <strong>好的&nbsp;</strong>。</p>

<p>换句话说，如果一个子序列是 <code>[nums[i<sub>1</sub>], nums[i<sub>2</sub>], ..., nums[i<sub>k</sub>]]</code>，其中 <code>i<sub>1</sub> &lt; i<sub>2</sub> &lt; ... &lt; i<sub>k</sub></code>，那么对于每个 <code>2 &lt;= j &lt;= k</code>，<code>abs(nums[i<sub>j</sub>] - nums[i<sub>j-1</sub>])</code> 必须是质数。</p>

<p>仅包含单个元素的子序列总是被认为是好子序列。</p>

<p>返回 <code>nums</code> 的&nbsp;<strong>最长好子序列&nbsp;</strong>的长度。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><strong>子序列&nbsp;</strong>是指从另一个数组中删除一些或不删除元素，且不改变其余元素顺序而衍生出来的数组。</li>
	<li><strong>质数&nbsp;</strong>是指大于 1 的自然数，且只有 1 和它自身两个因数。</li>
	<li>这里，<code>abs(x - y)</code> 表示 <code>x</code> 与 <code>y</code> 之间的绝对差值。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,6,10]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums</code> 的最长好子序列之一是 <code>[1, 4, 6]</code>。</li>
	<li>相邻元素之间的绝对差值分别为 <code>abs(4 - 1) = 3</code> 和 <code>abs(6 - 4) = 2</code>。3 和 2 都是质数。</li>
	<li>因此，答案为 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,10,9,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums</code> 的最长好子序列之一是 <code>[1, 4, 9, 6]</code>。</li>
	<li>相邻元素之间的绝对差值分别为 <code>abs(4 - 1) = 3</code>、<code>abs(9 - 4) = 5</code> 和 <code>abs(6 - 9) = 3</code>。它们全部都是质数。</li>
	<li>因此，答案为 4。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>7</sup></code></li>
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
