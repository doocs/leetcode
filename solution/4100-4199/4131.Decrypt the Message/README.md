---
comments: true
difficulty: 中等
---

<!-- problem:start -->

# [4131. 解密消息](https://leetcode.cn/problems/decrypt-the-message)

[English Version](/solution/4100-4199/4131.Decrypt%20the%20Message/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个字符串 <code>s</code>，表示一条由一个或多个标记（token）组成的加密消息。</p>

<p>每个标记均由小写英文字母组成，后面紧跟一个 <code>'#'</code> 和一个表示其加密密钥的整数。标记之间用单个空格分隔。</p>

<p>要&nbsp;<strong>解密&nbsp;</strong>一个标记，将每个字母向 <strong>前&nbsp;</strong>移动其密钥所指定的位数。字母表是循环的，因此将 <code>'a'</code> 向前移动一位会得到 <code>'z'</code>。</p>

<p>返回&nbsp;<strong>解密后的消息&nbsp;</strong>，其中密钥已被移除，解密后的单词保持原有顺序，并用单个空格分隔。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "abc#1"</span></p>

<p><strong>输出:</strong> <span class="example-io">"zab"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>标记 <code>"abc#1"</code> 的密钥为 1，因此每个字母都向前移动一位。</li>
	<li>字母 <code>'a'</code> 循环到 <code>'z'</code>，而 <code>'b'</code> 和 <code>'c'</code> 分别变成 <code>'a'</code> 和 <code>'b'</code>。</li>
	<li>因此，解密后的消息是 <code>"zab"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "az#2 bcd#27"</span></p>

<p><strong>输出:</strong> <span class="example-io">"yx abc"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>标记 <code>"az#2"</code> 的密钥为 2，因此其字母向前移动两位，变成 <code>"yx"</code>。</li>
	<li>标记 <code>"bcd#27"</code> 的密钥为 27，这等同于向前移动一位。其字母变成 <code>"abc"</code>。</li>
	<li>因此，解密后的消息是 <code>"yx abc"</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 由小写英文字母、<code>'#'</code>、数字和空格组成。</li>
	<li>标记之间恰好由一个空格分隔，且不含前导或尾随空格。</li>
	<li>每个标记包含一个或多个小写英文字母，后面紧跟 <code>'#'</code> 以及一个在 <code>[1, 10<sup>9</sup>]</code> 范围内的整数（不含前导零）。</li>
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
