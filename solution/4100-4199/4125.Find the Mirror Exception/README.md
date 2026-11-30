---
comments: true
difficulty: 简单
---

<!-- problem:start -->

# [4125. 找出镜像例外](https://leetcode.cn/problems/find-the-mirror-exception)

[English Version](/solution/4100-4199/4125.Find%20the%20Mirror%20Exception/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果将 <code>nums</code> 中某个整数的各位数字反转（忽略反转后的前导零）后，得到的整数不在 <code>nums</code> 中，那么该整数是一个 <strong>镜像例外</strong>。</p>

<p>返回镜像例外的 <strong>值</strong>。如果不存在镜像例外，则返回 -1。</p>

<p>题目保证，在 <code>nums</code> 中<strong>至多</strong>有一个值是镜像异常的，即使该值出现多次。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [19,18,18,18,91]</span></p>

<p><strong>输出：</strong> <span class="example-io">18</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums</code> 中不同的整数有 18、19 和 91。</li>
	<li>19 反转后得到 91，91 在 <code>nums</code> 中。</li>
	<li>91 反转后得到 19，19 在 <code>nums</code> 中。</li>
	<li>18 反转后得到 81，81 不在 <code>nums</code> 中。</li>
	<li>因此，18 是镜像例外。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>7 反转后仍为 7，7 在 <code>nums</code> 中。</li>
	<li>因此，不存在镜像例外，返回 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li>题目保证，按 <strong>不同的值</strong> 计，nums 中 <strong>至多</strong> 有一个镜像例外。</li>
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
