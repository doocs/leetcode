---
comments: true
difficulty: 中等
---

<!-- problem:start -->

# [4132. 重新排列有效前缀和](https://leetcode.cn/problems/valid-prefix-sum-rearrangement)

[English Version](/solution/4100-4199/4132.Valid%20Prefix%20Sum%20Rearrangement/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>如果 <code>nums</code> 的某个&nbsp;<strong>重新排列&nbsp;</strong>中，没有任何一个&nbsp;<strong>前缀&nbsp;</strong>和&nbsp;<strong>等于</strong> <code>k</code>，则称该重新排列是&nbsp;<strong>有效&nbsp;</strong>的。</p>

<p>返回 <code>nums</code> 的&nbsp;<strong>任意&nbsp;</strong>一个有效重新排列。如果不存在有效的重新排列，则返回一个&nbsp;<strong>空&nbsp;</strong>数组。</p>

<p>数组的&nbsp;<strong>前缀&nbsp;</strong>是指从数组开头开始并延伸到数组中任意位置的子数组。</p>

<p><strong>子数组&nbsp;</strong>是数组中连续的&nbsp;<strong>非空&nbsp;</strong>元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [3,1,4,2], k = 5</span></p>

<p><strong>输出:</strong> <span class="example-io">[1,2,3,4]</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>nums</code> 的有效重新排列之一是 <code>[1, 2, 3, 4]</code>。</li>
	<li>该排列的前缀和分别为 1、3、6 和 10，其中没有一个等于 <code><span class="example-io">k = 5</span></code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,3], k = 6</span></p>

<p><strong>输出:</strong> <span class="example-io">[]</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>nums</code> 的所有元素之和为 6，因此无论如何重新排列，整个数组的前缀和始终为 6。</li>
	<li>因此，不存在有效的重新排列，答案为空数组。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>14</sup></code></li>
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
