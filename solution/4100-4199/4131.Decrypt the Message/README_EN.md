---
comments: true
difficulty: Medium
---

<!-- problem:start -->

# [4131. Decrypt the Message](https://leetcode.com/problems/decrypt-the-message)

[中文文档](/solution/4100-4199/4131.Decrypt%20the%20Message/README.md)

## Description

<!-- description:start -->

<p>You are given a string <code>s</code> representing an encrypted message consisting of one or more tokens.</p>

<p>Each token consists of lowercase English letters, followed by <code>&#39;#&#39;</code> and an integer representing its encryption key. The tokens are separated by single spaces.</p>

<p>To <strong>decrypt</strong> a token, shift each letter <strong>backward</strong> by the number of positions specified by its key. The alphabet wraps around, so shifting <code>&#39;a&#39;</code> backward by one position produces <code>&#39;z&#39;</code>.</p>

<p>Return the <strong>decrypted message</strong>, with the keys removed and the decrypted words in their original order, separated by single spaces.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;abc#1&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">&quot;zab&quot;</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The token <code>&quot;abc#1&quot;</code> has a key of 1, so each letter is shifted backward by one position.</li>
	<li>The letter <code>&#39;a&#39;</code> wraps around to <code>&#39;z&#39;</code>, while <code>&#39;b&#39;</code> and <code>&#39;c&#39;</code> become <code>&#39;a&#39;</code> and <code>&#39;b&#39;</code>, respectively.</li>
	<li>Thus, the decrypted message is <code>&quot;zab&quot;</code>.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;az#2 bcd#27&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">&quot;yx abc&quot;</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The token <code>&quot;az#2&quot;</code> has a key of 2, so its letters are shifted backward by two positions, becoming <code>&quot;yx&quot;</code>.</li>
	<li>The token <code>&quot;bcd#27&quot;</code> has a key of 27, which is equivalent to shifting backward by one position. Its letters become <code>&quot;abc&quot;</code>.</li>
	<li>Thus, the decrypted message is <code>&quot;yx abc&quot;</code>.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> consists of lowercase English letters, <code>&#39;#&#39;</code>, digits, and spaces.</li>
	<li>Tokens are separated by exactly one space, with no leading or trailing spaces.</li>
	<li>Each token contains one or more lowercase English letters, followed by <code>&#39;#&#39;</code> and an integer in the range <code>[1, 10<sup>9</sup>]</code> without leading zeros.</li>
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
