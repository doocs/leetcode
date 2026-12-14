---
comments: true
difficulty: 中等
---

<!-- problem:start -->

# [4140. 统计数位和相等且满足下标间距的数对](https://leetcode.cn/problems/count-pairs-with-equal-digit-sum-and-index-gap)

[English Version](/solution/4100-4199/4140.Count%20Pairs%20With%20Equal%20Digit%20Sum%20and%20Index%20Gap/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>d</code>。</p>

<p>如果下标对 <code>(i, j)</code> 满足以下条件，则称它是&nbsp;<strong>有效</strong>&nbsp;下标对：</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt;&nbsp;n</code></li>
	<li><code>j - i &gt;= d</code></li>
	<li><code>nums[i]</code> 和 <code>nums[j]</code> 的数位和相等。</li>
</ul>

<p>返回有效下标对的 <strong>数量</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [12,21,30,3], d = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 中各元素的数位和依次为 <code>[3, 3, 3, 3]</code>。</p>

<p>如果下标对 <code>(i, j)</code> 对应的两个元素的数位和相等，且 <code>j - i &gt;= 1</code>，则该下标对是有效下标对。</p>

<p>有效下标对如下：</p>

<ul>
	<li>当 <code>i = 0</code> 时，有 <code>(0, 1)</code>、<code>(0, 2)</code>、<code>(0, 3)</code></li>
	<li>当 <code>i = 1</code> 时，有 <code>(1, 2)</code>、<code>(1, 3)</code></li>
	<li>当 <code>i = 2</code> 时，有 <code>(2, 3)</code></li>
</ul>

<p>因此，答案为 6。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [13,23,5,31], d = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 中各元素的数位和依次为 <code>[4, 5, 5, 4]</code>。</p>

<p>如果下标对 <code>(i, j)</code> 对应的两个元素的数位和相等，且 <code>j - i &gt;= 2</code>，则该下标对是有效下标对。</p>

<p>唯一有效下标对是 <code>(0, 3)</code>。因此，答案为 1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5], d = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>由于数组中只有一个元素，不存在满足 <code>0 &lt;= i &lt; j &lt; n</code> 的下标对 <code>(i, j)</code>。</p>

<p>因此，答案为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= d &lt;= n</code></li>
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
