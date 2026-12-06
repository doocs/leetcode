---
comments: true
difficulty: Medium
---

<!-- problem:start -->

# [4130. Time Needed to Receive Candy](https://leetcode.com/problems/time-needed-to-receive-candy)

[中文文档](/solution/4100-4199/4130.Time%20Needed%20to%20Receive%20Candy/README.md)

## Description

<!-- description:start -->

<p>You are given two integers, <code>numAdults</code> and <code>numChildren</code>.</p>

<p>A candy store has two queues. The adults&#39; queue holds <code>numAdults</code> adults, while the children&#39;s queue holds <code>numChildren</code> children followed by another child named Bob, for a total of <code>numChildren + 1</code> children.</p>

<p>Every <strong>5 minutes</strong>, starting at time 0, the store opens a bag of 12 candies and <strong>immediately</strong> hands them out, one candy per person, to the people at the <strong>front</strong> of the queues.</p>

<p>The candies in each bag are split as follows:</p>

<ul>
	<li>8 candies go to the children&#39;s queue and 4 go to the adults&#39; queue.</li>
	<li>If either queue has <strong>fewer</strong> people than its share, its <strong>unused</strong> candies go to the other queue.</li>
</ul>

<p>Each person leaves the queue after receiving a candy. Any candies left after both queues are empty remain <strong>unused</strong>.</p>

<p>Return the time, in minutes, at which Bob receives his candy.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">numAdults = 9, numChildren = 15</span></p>

<p><strong>Output:</strong> <span class="example-io">5</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>At <code>time = 0</code>, 4 adults and 8 children receive candies from the first bag.</li>
	<li>After the distribution, 5 adults remain in the adults&#39; queue, and 7 children remain ahead of Bob, making him the 8th child in the children&#39;s queue.</li>
	<li>At <code>time = 5</code>, the second bag is opened, and Bob receives a candy. Therefore, the answer is 5.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">numAdults = 6, numChildren = 16</span></p>

<p><strong>Output:</strong> <span class="example-io">5</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>At <code>time = 0</code>, 4 adults and 8 children receive candies from the first bag.</li>
	<li>After the distribution, 2 adults remain in the adults&#39; queue, and 8 children remain ahead of Bob, making him the 9th child in the children&#39;s queue.</li>
	<li>At <code>time = 5</code>, the second bag is opened. The remaining 2 adults receive candies, leaving 10 candies for the children&#39;s queue. Since Bob is the 9th child in the queue, he receives a candy. Therefore, the answer is 5.</li>
</ul>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">numAdults = 7, numChildren = 3</span></p>

<p><strong>Output:</strong> <span class="example-io">0</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>At <code>time = 0</code>, the first bag is opened. There are 7 adults and 4 children (including Bob), for a total of 11 people.</li>
	<li>The children&#39;s queue uses 4 of its 8 candies. Its 4 unused candies go to the adults&#39; queue, giving it 8 candies, enough for all 7 adults.</li>
	<li>Everyone receives a candy, including Bob. Therefore, the answer is 0.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>0 &lt;= numAdults, numChildren &lt;= 100</code>​​​​​​​</li>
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
