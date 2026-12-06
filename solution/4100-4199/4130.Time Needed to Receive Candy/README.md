---
comments: true
difficulty: 中等
---

<!-- problem:start -->

# [4130. 获得糖果需要的时间](https://leetcode.cn/problems/time-needed-to-receive-candy)

[English Version](/solution/4100-4199/4130.Time%20Needed%20to%20Receive%20Candy/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你两个整数 <code>numAdults</code> 和 <code>numChildren</code>。</p>

<p>一家糖果店有两个队列。成人队列里有 <code>numAdults</code> 个成人，而儿童队列里有 <code>numChildren</code> 个儿童，后面还跟着一个名叫 Bob 的孩子，总共有 <code>numChildren + 1</code> 个儿童。</p>

<p>每过 5 分钟（从时间 0 开始），糖果店会打开一袋装有 12 颗糖果的袋子，并立即将它们分发给队列最前面的人，每人分得一颗糖。每个人在收到糖果后会离开队列。</p>

<p>每袋糖果的分配规则如下：</p>

<ul>
	<li>8 颗糖果分给儿童队列，4 颗糖果分给成人队列。</li>
	<li>如果任一队列的人数少于其分配的份额，多余的糖果将分配给另一个队列。</li>
</ul>

<p>每个人在领到一颗糖果后离开队列。两条队列都为空后剩下的糖果则不再使用。</p>

<p>返回 Bob 收到糖果的时间（以分钟为单位）。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<div class="example-block">
<p><span class="example-io"><strong>输入：</strong>numAdults = 9, numChildren = 15</span></p>

<p><span class="example-io"><strong>输出：</strong>5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>在 <code>time = 0</code> 时，第一袋糖果分发给了 4 个成人和 8 个儿童。</li>
	<li>分发后，成人队列中还剩 5 个成人，儿童队列中在 Bob 之前还剩 7 个儿童，这使得他成为儿童队列中的第 8 个儿童。</li>
	<li>在 <code>time = 5</code> 时，第二袋糖果被打开，Bob 收到了一颗糖果。因此，答案是 5。</li>
</ul>
</div>

<p><strong>示例 2:</strong></p>

<div class="example-block">
<p><span class="example-io"><strong>输入：</strong>numAdults = 6, numChildren = 16</span></p>

<p><span class="example-io"><strong>输出：</strong>5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>在 <code>time = 0</code> 时，第一袋糖果分发给了 4 个成人和 8 个儿童。</li>
	<li>分发后，成人队列中还剩 2 个成人，儿童队列中在 Bob 之前还剩 8 个儿童，这使得他成为儿童队列中的第 9 个儿童。</li>
	<li>在 <code>time = 5</code> 时，第二袋糖果被打开。剩余的 2 个成人收到了糖果，留下 10 颗糖果分给儿童队列。因为 Bob 是队列中的第 9 个儿童，所以他收到了一颗糖果。因此，答案是 5。</li>
</ul>
</div>

<p><strong>示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><strong>输入：</strong>numAdults = 7, numChildren = 3</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>在 <code>time = 0</code> 时，第一袋糖果被打开。共有 7 个成人和 4 个儿童（包括 Bob），总共 11 个人。</li>
	<li>儿童队列用掉了8颗糖果中的4颗。剩余未使用的4颗糖果转给成人队列，使成人队列共有8颗糖果，足够分给全部7位成人。</li>
	<li>每个人都领到了一颗糖果，包括Bob。因此，答案是0。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>0 &lt;= numAdults, numChildren &lt;= 100</code></li>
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
