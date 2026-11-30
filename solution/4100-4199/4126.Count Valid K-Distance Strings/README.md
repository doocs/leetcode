---
comments: true
difficulty: 中等
---

<!-- problem:start -->

# [4126. 统计有效的 K 距离字符串数目](https://leetcode.cn/problems/count-valid-k-distance-strings)

[English Version](/solution/4100-4199/4126.Count%20Valid%20K-Distance%20Strings/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你两个整数 <code>n</code> 和 <code>k</code>。</p>

<p>对于一个由小写英文字母组成、长度为 <code>n</code> 的字符串 <code>s</code>，如果对于每个满足 <code>0 &lt;= i &lt; n - k</code> 的下标 <code>i</code>，<code>s[i]</code> 和 <code>s[i + k]</code> 都 <strong>不同</strong>，则称 <code>s</code> 是 <strong>有效</strong>&nbsp;字符串。</p>

<p>返回长度为 <code>n</code> 的有效字符串的 <strong>数量</strong> 对 <code>10<sup>9</sup> + 7</code> <strong>取模</strong> 的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">16250</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标 0 处可以选择从 <code>'a'</code> 到 <code>'z'</code> 的任意字母，共有 26 种选择。</li>
	<li>下标 1 处可以选择从 <code>'a'</code> 到 <code>'z'</code> 中除下标 0 处字符以外的任意字母，共有 25 种选择。</li>
	<li>下标 2 处可以选择从 <code>'a'</code> 到 <code>'z'</code> 中除下标 1 处字符以外的任意字母，共有 25 种选择。</li>
	<li>有效字符串的总数为 <code>26 * 25 * 25 = 16250</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">16900</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标 0 处可以选择从 <code>'a'</code> 到 <code>'z'</code> 的任意字母，共有 26 种选择。</li>
	<li>下标 1 处可以选择从 <code>'a'</code> 到 <code>'z'</code> 的任意字母，共有 26 种选择。</li>
	<li>下标 2 处的字符必须与下标 0 处的字符不同，因此共有 25 种选择。</li>
	<li>有效字符串的总数为 <code>26 * 26 * 25 = 16900</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt; n</code></li>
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
