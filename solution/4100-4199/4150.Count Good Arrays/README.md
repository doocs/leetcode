---
comments: true
difficulty: 中等
---

<!-- problem:start -->

# [4150. 统计好数组的数目](https://leetcode.cn/problems/count-good-arrays)

[English Version](/solution/4100-4199/4150.Count%20Good%20Arrays/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>将 <strong>每个</strong> <code>nums[i]</code> 替换为区间 <code>[1, nums[i]]</code>（含两端）内的任意整数。</p>

<p>如果一个数组中任意一对 <strong>相邻</strong> 元素的 <strong>绝对差</strong> 都 <strong>至多</strong> 为 1，则称该数组为 <strong>好数组</strong>。长度为 1 的数组一定是好数组。</p>

<p>返回可以得到的 <strong>不同</strong> 好数组的数目。</p>

<p>由于答案可能很大，请返回答案对 <code>10<sup>9</sup> + 7</code> <strong>取模</strong> 的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,100,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>好数组有 <code>[1, 1, 1]</code>、<code>[1, 1, 2]</code>、<code>[1, 2, 1]</code>、<code>[1, 2, 2]</code> 和 <code>[1, 2, 3]</code>。因此，答案为 5。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [100,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>好数组有 <code>[1, 1, 1]</code>、<code>[1, 1, 2]</code>、<code>[2, 1, 1]</code> 和 <code>[2, 1, 2]</code>。因此，答案为 4。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,100,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>好数组有 <code>[1, 1, 1]</code>、<code>[1, 1, 2]</code>、<code>[1, 2, 1]</code>、<code>[1, 2, 2]</code>、<code>[2, 1, 1]</code>、<code>[2, 1, 2]</code>、<code>[2, 2, 1]</code>、<code>[2, 2, 2]</code> 和 <code>[2, 3, 2]</code>。因此，答案为 9。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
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
