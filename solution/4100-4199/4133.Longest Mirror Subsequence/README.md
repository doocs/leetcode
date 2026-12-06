---
comments: true
difficulty: 困难
---

<!-- problem:start -->

# [4133. 最长镜像子序列](https://leetcode.cn/problems/longest-mirror-subsequence)

[English Version](/solution/4100-4199/4133.Longest%20Mirror%20Subsequence/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果一个&nbsp;<strong>非空</strong><strong>子序列&nbsp;</strong>的&nbsp;<strong>前半部分&nbsp;</strong>之和等于其&nbsp;<strong>后半部分&nbsp;</strong>之和，则称其为&nbsp;<strong>镜像子序列&nbsp;</strong>。</p>

<p>对于长度为&nbsp;<strong>奇数&nbsp;</strong>的子序列，在比较两部分之和时忽略 <strong>正中间&nbsp;</strong>的元素。特别地，长度为 1 的子序列始终是镜像子序列。</p>

<p>返回一个整数，表示 <code>nums</code> 中&nbsp;<strong>最长镜像子序列&nbsp;</strong>的<strong>长度</strong>。</p>

<p><strong>子序列&nbsp;</strong>是指从另一个数组中删除一些或不删除元素，且不改变剩余元素顺序所得到的新数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [4,-5,9,2,3,-4]</span></p>

<p><strong>输出:</strong> <span class="example-io">5</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>其中一个最长镜像子序列是 <code>[4, -5, 9, 3, -4]</code>。</li>
	<li>它的前半部分是 <code>[4, -5]</code>，和为 <code>4 + (-5) = -1</code>。</li>
	<li>中间元素 9 被忽略。</li>
	<li>它的后半部分是 <code>[3, -4]</code>，和为 <code>3 + (-4) = -1</code>。</li>
	<li>因此，该子序列是一个长度为 5 的镜像子序列。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,1,2]</span></p>

<p><strong>输出:</strong> <span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>整个数组就是一个镜像子序列。</li>
	<li>它的前半部分是 <code>[1, 2]</code>，和为 <code>1 + 2 = 3</code>。</li>
	<li>它的后半部分是 <code>[1, 2]</code>，和为 <code>1 + 2 = 3</code>。</li>
	<li>由于两部分之和相等，所以答案是 4。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong></p>

<p>不存在长度为 2 或 3 的镜像子序列，因此答案是 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 50</code></li>
	<li><code>-20 &lt;= nums[i] &lt;= 20</code></li>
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
