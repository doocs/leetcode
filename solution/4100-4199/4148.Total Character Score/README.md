---
comments: true
difficulty: 简单
---

<!-- problem:start -->

# [4148. 字符总分](https://leetcode.cn/problems/total-character-score)

[English Version](/solution/4100-4199/4148.Total%20Character%20Score/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你两个字符串 <code>word</code> 和 <code>chars</code>，以及一个与 <code>chars</code> 长度相同的整数数组 <code>limits</code>。</p>

<p>对于每个下标 <code>i</code>，<code>chars[i]</code> 在 <code>word</code> 中的前 <code>limits[i]</code> 次 <strong>出现</strong> 各得 1 分。</p>

<p>此后，<code>chars[i]</code> 每次出现得 0 分。<code>word</code> 中未出现在 <code>chars</code> 中的字符也各得 0 分。</p>

<p>返回 <code>word</code> 的 <strong>总分</strong>，即其中所有字符的得分之和。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">word = "aabbc", chars = "abc", limits = [2,1,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>'a'</code> 出现了两次，每次得 1 分。</li>
	<li><code>'b'</code> 第一次出现得 1 分，第二次出现得 0 分。</li>
	<li><code>'c'</code> 只出现了一次，得 1 分。</li>
</ul>

<p>因此，总分为 <code>2 + 1 + 1 = 4</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">word = "aba", chars = "abc", limits = [1,2,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>'a'</code> 第一次出现得 1 分，第二次出现得 0 分。</li>
	<li><code>'b'</code> 只出现了一次，得 1 分。</li>
	<li><code>'c'</code> 未在 <code>word</code> 中出现，因此得 0 分。</li>
</ul>

<p>因此，总分为 <code>1 + 1 + 0 = 2</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">word = "leetcode", chars = "etc", limits = [2,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>'e'</code> 前两次出现各得 1 分，第三次出现得 0 分。</li>
	<li><code>'t'</code> 只出现了一次，得 1 分。</li>
	<li><code>'c'</code> 只出现了一次，得 1 分。</li>
	<li>其余字符（<code>'l'</code>、<code>'o'</code>、<code>'d'</code>）均未出现在 <code>chars</code> 中，因此各得 0 分。</li>
</ul>

<p>因此，总分为 <code>2 + 1 + 1 = 4</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 100</code></li>
	<li><code>1 &lt;= chars.length == limits.length &lt;= 26</code></li>
	<li><code>1 &lt;= limits[i] &lt;= 100</code></li>
	<li><code>word</code> 和 <code>chars</code> 仅由小写英文字母组成。</li>
	<li><code>chars</code> 中的所有字符互不相同。</li>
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
