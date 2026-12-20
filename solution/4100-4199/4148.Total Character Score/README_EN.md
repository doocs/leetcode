---
comments: true
difficulty: Easy
---

<!-- problem:start -->

# [4148. Total Character Score](https://leetcode.com/problems/total-character-score)

[中文文档](/solution/4100-4199/4148.Total%20Character%20Score/README.md)

## Description

<!-- description:start -->

<p>You are given two strings <code>word</code> and <code>chars</code>, and an integer array <code>limits</code> of the same length as <code>chars</code>.</p>

<p>For each index <code>i</code>, the first <code>limits[i]</code> <strong>occurrences</strong> of <code>chars[i]</code> in <code>word</code> each earn 1 point.</p>

<p>Any further occurrences of <code>chars[i]</code> earn 0 points. Characters of <code>word</code> that are not in <code>chars</code> also earn 0 points.</p>

<p>Return the <strong>total score</strong> of <code>word</code>, which is the sum of the points earned by all its characters.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">word = &quot;aabbc&quot;, chars = &quot;abc&quot;, limits = [2,1,3]</span></p>

<p><strong>Output:</strong> <span class="example-io">4</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Both occurrences of <code>&#39;a&#39;</code> earn 1 point each.</li>
	<li>The first occurrence of <code>&#39;b&#39;</code> earns 1 point, and the second earns 0 points.</li>
	<li>The only occurrence of <code>&#39;c&#39;</code> earns 1 point.</li>
</ul>

<p>Therefore, the total score is <code>2 + 1 + 1 = 4</code>.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">word = &quot;aba&quot;, chars = &quot;abc&quot;, limits = [1,2,5]</span></p>

<p><strong>Output:</strong> <span class="example-io">2</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The first occurrence of <code>&#39;a&#39;</code> earns 1 point, and the second earns 0 points.</li>
	<li>The only occurrence of <code>&#39;b&#39;</code> earns 1 point.</li>
	<li><code>&#39;c&#39;</code> does not appear in <code>word</code>, so it earns 0 points.</li>
</ul>

<p>Therefore, the total score is <code>1 + 1 + 0 = 2</code>.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">word = &quot;leetcode&quot;, chars = &quot;etc&quot;, limits = [2,1,2]</span></p>

<p><strong>Output:</strong> <span class="example-io">4</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The first 2 occurrences of <code>&#39;e&#39;</code> earn 1 point each, and the third earns 0 points.</li>
	<li>The only occurrence of <code>&#39;t&#39;</code> earns 1 point.</li>
	<li>The only occurrence of <code>&#39;c&#39;</code> earns 1 point.</li>
	<li>The remaining characters (<code>&#39;l&#39;</code>, <code>&#39;o&#39;</code>, <code>&#39;d&#39;</code>) are not in <code>chars</code>, so they earn 0 points.</li>
</ul>

<p>Therefore, the total score is <code>2 + 1 + 1 = 4</code>.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 100</code></li>
	<li><code>1 &lt;= chars.length == limits.length &lt;= 26</code></li>
	<li><code>1 &lt;= limits[i] &lt;= 100</code></li>
	<li><code>word</code> and <code>chars</code> consist of lowercase English letters.</li>
	<li>All characters in <code>chars</code> are unique.</li>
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
