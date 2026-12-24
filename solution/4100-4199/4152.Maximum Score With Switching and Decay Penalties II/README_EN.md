---
comments: true
difficulty: Hard
---

<!-- problem:start -->

# [4152. Maximum Score With Switching and Decay Penalties II 🔒](https://leetcode.com/problems/maximum-score-with-switching-and-decay-penalties-ii)

[中文文档](/solution/4100-4199/4152.Maximum%20Score%20With%20Switching%20and%20Decay%20Penalties%20II/README.md)

## Description

<!-- description:start -->

<p>You are given a 2D integer array <code>events</code> of size <code>n &times; 3</code>, a <code>3 &times; 3</code> integer matrix <code>transitionCost</code>, and an integer array <code>decay</code> of length 3.</p>

<p>There are <code>n</code> time steps, numbered 0 to <code>n - 1</code>. At each step you occupy <strong>exactly one</strong> of 3 states, labeled 0, 1, and 2. Occupying state <code>s</code> at step <code>i</code> earns <code>events[i][s]</code> points.</p>

<p>The state at step 0 is your free choice and costs nothing.</p>

<p>For each step <code>i</code> from 1 to <code>n - 1</code>, let <code>prev</code> be the state at step <code>i - 1</code> and <code>cur</code> be the state at step <code>i</code>. You pay <strong>exactly one</strong> penalty at step <code>i</code>:</p>

<ul>
	<li>If <code>cur != prev</code>, you pay <code>transitionCost[prev][cur]</code>.</li>
	<li>If <code>cur == prev</code>, you pay <code>decay[cur] * k</code>, where <code>k</code> is the <strong>largest</strong> integer such that steps <code>i - k</code> through <code>i - 1</code> are <strong>all</strong> in state <code>cur</code>.</li>
</ul>

<p>Your <strong>score</strong> is the sum of all points <strong>earned minus</strong> the sum of all <strong>penalties</strong> paid.</p>

<p>Return the <strong>maximum</strong> score you can achieve.</p>

<p>Note that <code>transitionCost</code> is not necessarily <strong>symmetric</strong>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">events = [[9,2,1],[8,3,1],[2,7,1],[9,2,1]], transitionCost = [[0,1,6],[1,0,6],[6,6,0]], decay = [4,1,1]</span></p>

<p><strong>Output:</strong> <span class="example-io">27</span></p>

<p><strong>Explanation:</strong></p>

<p>Choose the states <code>[0, 0, 1, 0]</code>.</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">Step</th>
			<th scope="col" style="text-align:center;">State</th>
			<th scope="col" style="text-align:center;">Points</th>
			<th scope="col" style="text-align:center;">Penalty</th>
			<th scope="col" style="text-align:center;">Score</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">9</td>
			<td style="text-align:center;">0 (free)</td>
			<td style="text-align:center;">9</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">8</td>
			<td style="text-align:center;">4 (stay, k = 1)</td>
			<td style="text-align:center;">13</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">7</td>
			<td style="text-align:center;">1 (switch)</td>
			<td style="text-align:center;">19</td>
		</tr>
		<tr>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">9</td>
			<td style="text-align:center;">1 (switch)</td>
			<td style="text-align:center;">27</td>
		</tr>
	</tbody>
</table>

<p>Hence, the answer is 27.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">events = [[5,1,1],[1,8,1],[5,1,1]], transitionCost = [[0,2,9],[9,0,9],[9,9,0]], decay = [1,1,1]</span></p>

<p><strong>Output:</strong> <span class="example-io">11</span></p>

<p><strong>Explanation:</strong></p>

<p>Choose the states <code>[0, 1, 1]</code>.</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">Step</th>
			<th scope="col" style="text-align:center;">State</th>
			<th scope="col" style="text-align:center;">Points</th>
			<th scope="col" style="text-align:center;">Penalty</th>
			<th scope="col" style="text-align:center;">Score</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">5</td>
			<td style="text-align:center;">0 (free)</td>
			<td style="text-align:center;">5</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">8</td>
			<td style="text-align:center;">2 (switch)</td>
			<td style="text-align:center;">11</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1 (stay, k = 1)</td>
			<td style="text-align:center;">11</td>
		</tr>
	</tbody>
</table>

<p>Hence, the answer is 11.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">events = [[6,2,1],[6,2,1],[6,2,1]], transitionCost = [[0,9,9],[9,0,9],[9,9,0]], decay = [1,1,1]</span></p>

<p><strong>Output:</strong> <span class="example-io">15</span></p>

<p><strong>Explanation:</strong></p>

<p>Choose the states <code>[0, 0, 0]</code>.</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">Step</th>
			<th scope="col" style="text-align:center;">State</th>
			<th scope="col" style="text-align:center;">Points</th>
			<th scope="col" style="text-align:center;">Penalty</th>
			<th scope="col" style="text-align:center;">Score</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">6</td>
			<td style="text-align:center;">0 (free)</td>
			<td style="text-align:center;">6</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">6</td>
			<td style="text-align:center;">1 (stay, k = 1)</td>
			<td style="text-align:center;">11</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">6</td>
			<td style="text-align:center;">2 (stay, k = 2)</td>
			<td style="text-align:center;">15</td>
		</tr>
	</tbody>
</table>

<p>Hence, the answer is 15.</p>
</div>

<p><strong class="example">Example 4:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">events = [[-1,-4,-4],[-1,-4,-4]], transitionCost = [[0,5,5],[5,0,5],[5,5,0]], decay = [3,3,3]</span></p>

<p><strong>Output:</strong> <span class="example-io">-5</span></p>

<p><strong>Explanation:</strong></p>

<p>Choose the states <code>[0, 0]</code>.</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">Step</th>
			<th scope="col" style="text-align:center;">State</th>
			<th scope="col" style="text-align:center;">Points</th>
			<th scope="col" style="text-align:center;">Penalty</th>
			<th scope="col" style="text-align:center;">Score</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">-1</td>
			<td style="text-align:center;">0 (free)</td>
			<td style="text-align:center;">-1</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">-1</td>
			<td style="text-align:center;">3 (stay, k = 1)</td>
			<td style="text-align:center;">-5</td>
		</tr>
	</tbody>
</table>

<p>Hence, the answer is -5.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= n == events.length &lt;= 10<sup>5</sup></code></li>
	<li><code>events[i].length == 3</code></li>
	<li><code>-10<sup>5</sup> &lt;= events[i][j] &lt;= 10<sup>5</sup></code></li>
	<li><code>transitionCost.length == transitionCost[u].length == 3</code></li>
	<li><code>0 &lt;= transitionCost[u][v] &lt;= 10<sup>9</sup></code></li>
	<li><code>transitionCost[u][u] == 0</code> for <code>0 &lt;= u &lt; 3</code></li>
	<li><code>decay.length == 3</code></li>
	<li><code>0 &lt;= decay[s] &lt;= 10<sup>5</sup></code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1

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
