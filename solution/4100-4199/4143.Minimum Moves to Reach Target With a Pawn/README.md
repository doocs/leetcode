---
comments: true
difficulty: 困难
---

<!-- problem:start -->

# [4143. 用兵到达目标所需的最小移动次数 🔒](https://leetcode.cn/problems/minimum-moves-to-reach-target-with-a-pawn)

[English Version](/solution/4100-4199/4143.Minimum%20Moves%20to%20Reach%20Target%20With%20a%20Pawn/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你两个整数数组 <code>start</code> 和 <code>target</code>，其中 <code>start = [startRow, startCol]</code> 表示兵（Pawn）的起始位置，<code>target = [targetRow, targetCol]</code> 表示 8 × 8 棋盘上的目标单元格。</p>

<p>行从下到上编号为 1 到 8，列从左到右编号为 1 到 8。</p>

<p>棋盘上没有其他棋子。</p>

<p>兵从 <code>(startRow, startCol)</code> 出发，必须按照以下规则到达 <code>(targetRow, targetCol)</code>：</p>

<ul>
	<li>兵只能&nbsp;<strong>向前&nbsp;</strong>移动，即其行号增加。</li>
	<li>兵在同一列中向前移动。在第一步移动时，如果 <code>startRow == 2</code>，它可以向前移动 <strong>1 行或 2 行</strong>；否则，它每次&nbsp;<strong>只能&nbsp;</strong>向前移动 1 行。</li>
	<li>兵不能&nbsp;<strong>斜向&nbsp;</strong>移动。</li>
	<li>当兵到达第 8 行时，它会立即升变为玩家所选择的车（Rook）、马（Knight）、象（Bishop）或后（Queen）之一。</li>
</ul>

<p><strong>升变后的棋子</strong>按以下方式移动：</p>

<figure style="display: inline-block; margin: 0 10px;"><img alt="Rook" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4143.Minimum%20Moves%20to%20Reach%20Target%20With%20a%20Pawn/images/image-20260914083058-2.png" style="width: 300px; height: 300px;" />
<figcaption style="text-align: center;"><strong>车的移动方式</strong></figcaption>
</figure>

<figure style="display: inline-block; margin: 0 10px;"><img alt="Knight" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4143.Minimum%20Moves%20to%20Reach%20Target%20With%20a%20Pawn/images/image-20260914082957-1.png" style="width: 300px; height: 300px;" />
<figcaption style="text-align: center;"><strong>马的移动方式</strong></figcaption>
</figure>

<figure style="display: inline-block; margin: 0 10px;"><img alt="Bishop" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4143.Minimum%20Moves%20to%20Reach%20Target%20With%20a%20Pawn/images/image-20260914083155-3.png" style="width: 300px; height: 300px;" />
<figcaption style="text-align: center;"><strong>象的移动方式</strong></figcaption>
</figure>

<figure style="display: inline-block; margin: 0 10px;"><img alt="Queen" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4143.Minimum%20Moves%20to%20Reach%20Target%20With%20a%20Pawn/images/image-20260914083229-5.png" style="width: 300px; height: 300px;" />
<figcaption style="text-align: center;"><strong>后的移动方式</strong></figcaption>
</figure>

<p>返回到达 <code>target</code> 单元格所需的&nbsp;<strong>最少&nbsp;</strong>移动步数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">start = [2,1], target = [6,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于 <code>startRow = 2</code>，兵在第一步可以向前移动两行。</li>
	<li>兵需要 5 步到达第 8 行：<code>[2, 1] -&gt; [4, 1] -&gt; [5, 1] -&gt; [6, 1] -&gt; [7, 1] -&gt; [8, 1]</code>。</li>
	<li>最优选择是将兵升变为马。</li>
	<li>然后马可以用 1 步从 <code>[8, 1]</code> 移动到 <code>[6, 2]</code>。</li>
	<li>因此，答案为 6。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">start = [7,4], target = [2,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>兵从第 7 行开始，因此需要 1 步到达第 8 行。</li>
	<li>最优选择是将兵升变为后。</li>
	<li>后可以用 2 步从 <code>[8, 4]</code> 到达 <code>[2, 8]</code>：<code>[8, 4] -&gt; [8, 8] -&gt; [2, 8]</code>。</li>
	<li>因此，答案为 3。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">start = [8,5], target = [6,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于兵已经在第 8 行，它可以不消耗步数直接升变。</li>
	<li>最优选择是将兵升变为象。</li>
	<li>象可以用 1 步从 <code>[8, 5]</code> 移动到 <code>[6, 3]</code>。</li>
	<li>因此，答案为 1。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">start = [3,4], target = [6,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于目标在同一列且位于兵的前方，因此不需要升变。</li>
	<li>兵可以直接用 3 步从第 3 行移动到第 6 行。</li>
	<li>因此，答案为 3。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>start = [startRow, startCol]</code></li>
	<li><code>target = [targetRow, targetCol]</code></li>
	<li><code>2 &lt;= startRow &lt;= 8</code></li>
	<li><code>1 &lt;= startCol, targetRow, targetCol &lt;= 8</code></li>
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
