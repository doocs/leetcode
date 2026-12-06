---
comments: true
difficulty: 中等
---

<!-- problem:start -->

# [4136. 使数组变为回文数组的最少操作次数](https://leetcode.cn/problems/minimum-operations-to-make-array-palindromic)

[English Version](/solution/4100-4199/4136.Minimum%20Operations%20to%20Make%20Array%20Palindromic/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数数组 <code>nums</code>。</p>

<p>你可以执行下述操作 <strong>任意</strong> 次（包括零次）：</p>

<ul>
	<li>选择两个整数 <code>x</code> 和 <code>y</code>，将 <code>nums</code> 中所有值为 <code>x</code> 的元素替换为 <code>y</code>。</li>
</ul>

<p>返回将 <code>nums</code> 变成 <strong>回文数组</strong> 所需的 <strong>最少</strong>操作次数。</p>

<p>如果一个数组从左到右和从右到左读取的结果相同，则称它为 <strong>回文数组</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,3,1,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>以下是一种将 <code>nums</code> 变成回文数组的操作序列：</p>

<ul>
	<li>选择 <code>x = 1</code> 和 <code>y = 4</code>，将 <code>nums</code> 变为 <code>[4, 2, 3, 3, 4, 4]</code>。</li>
	<li>选择 <code>x = 2</code> 和 <code>y = 4</code>，将 <code>nums</code> 变为 <code>[4, 4, 3, 3, 4, 4]</code>，这是一个回文数组。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>以下是一种将 <code>nums</code> 变成回文数组的操作序列：</p>

<ul>
	<li>选择 <code>x = 1</code> 和 <code>y = 5</code>，将 <code>nums</code> 变为 <code>[5, 2, 3, 4, 5]</code>。</li>
	<li>选择 <code>x = 4</code> 和 <code>y = 2</code>，将 <code>nums</code> 变为 <code>[5, 2, 3, 2, 5]</code>，这是一个回文数组。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,4,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 已经是一个回文数组。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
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
