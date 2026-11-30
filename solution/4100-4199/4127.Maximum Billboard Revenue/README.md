---
comments: true
difficulty: 中等
---

<!-- problem:start -->

# [4127. 最大广告牌收益](https://leetcode.cn/problems/maximum-billboard-revenue)

[English Version](/solution/4100-4199/4127.Maximum%20Billboard%20Revenue/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个&nbsp;<strong>严格递增&nbsp;</strong>的整数数组 <code>positions</code>，其中 <code>positions[i]</code> 是城市 <code>i</code> 在一条直线上的位置，以及一个整数数组 <code>revenue</code>，其中 <code>revenue[i]</code> 是在城市 <code>i</code> 建造普通广告牌所能获得的收益。</p>

<p>同时给你两个整数 <code>gap</code> 和 <code>boost</code>。</p>

<p>你可以在每个城市&nbsp;<strong>最多&nbsp;</strong>建造一个广告牌。任意两个广告牌之间的距离必须&nbsp;<strong>至少&nbsp;</strong>为 <code>gap</code>，其中城市 <code>i</code> 和城市 <code>j</code> 之间的距离为 <code>abs(positions[i] - positions[j])</code>。</p>

<p>你&nbsp;<strong>最多&nbsp;</strong>可以将其中一个建造的广告牌设为&nbsp;<strong>数字广告牌&nbsp;</strong>。在城市 <code>i</code> 的数字广告牌可以获得 <code>boost * revenue[i]</code> 的收益，而不是 <code>revenue[i]</code>，但它与任何其他广告牌之间的距离必须&nbsp;<strong>至少&nbsp;</strong>为 <code>2 * gap</code>。</p>

<p>返回所能获得的&nbsp;<strong>最大&nbsp;</strong>总收益。</p>

<p>如果一个数组的每个元素都&nbsp;<strong>严格大于&nbsp;</strong>它&nbsp;<strong>前一个&nbsp;</strong>元素（如果存在），则称该数组是&nbsp;<strong>严格递增&nbsp;</strong>的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">positions = [1,5,9], revenue = [2,3,4], gap = 4, boost = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">10</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>在 <code>positions[2] = 9</code> 建造一个数字广告牌，获得收益 <code>boost * revenue[2] = 2 * 4 = 8</code>。</li>
	<li>其他所有广告牌必须距离它至少 <code>2 * gap = 8</code>：
	<ul>
		<li><code>positions[2] - positions[1] = 9 - 5 = 4</code>，小于 8，因此不在该城市建广告牌。</li>
		<li><code>positions[2] - positions[0] = 9 - 1 = 8</code>，可以建造广告牌。</li>
	</ul>
	</li>
	<li>在 <code>positions[0] = 1</code> 建造一个普通广告牌，获得收益 <code>revenue[0] = 2</code>。</li>
	<li>总收益为 <code>8 + 2 = 10</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">positions = [1,3,5], revenue = [2,6,3], gap = 2, boost = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">12</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>在 <code>positions[1] = 3</code> 建造一个数字广告牌，获得收益 <code>boost * revenue[1] = 2 * 6 = 12</code>。</li>
	<li>其他所有广告牌必须距离它至少 <code>2 * gap = 4</code>：
	<ul>
		<li><code>positions[1] - positions[0] = 3 - 1 = 2</code>，小于 4，因此不在该城市建广告牌。</li>
		<li><code>positions[2] - positions[1] = 5 - 3 = 2</code>，小于 4，因此不在该城市建广告牌。</li>
	</ul>
	</li>
	<li>总收益为 12，来自这单个广告牌。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">positions = [1,3,5], revenue = [2,3,2], gap = 2, boost = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">7</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>在所有三个城市都建造普通广告牌，这是允许的，因为不需要数字广告牌：
	<ul>
		<li><code>positions[1] - positions[0] = 3 - 1 = 2</code>，至少为 <code>gap = 2</code>。</li>
		<li><code>positions[2] - positions[1] = 5 - 3 = 2</code>，至少为 <code>gap = 2</code>。</li>
	</ul>
	</li>
	<li>总收益为 <code>2 + 3 + 2 = 7</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= positions.length == revenue.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= positions[i], revenue[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= gap, boost &lt;= 10<sup>5</sup></code></li>
	<li><code>positions</code> 按严格递增顺序排序</li>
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
