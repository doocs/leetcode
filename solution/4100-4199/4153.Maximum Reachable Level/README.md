---
comments: true
difficulty: 简单
---

<!-- problem:start -->

# [4153. 最大可达等级](https://leetcode.cn/problems/maximum-reachable-level)

[English Version](/solution/4100-4199/4153.Maximum%20Reachable%20Level/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你四个整数 <code>x</code>、<code>fastRate</code>、<code>slowRate</code> 和 <code>t</code>，其中 <code>x</code> 是当前等级，<code>t</code> 是可用总时间（分钟）。</p>

<p>从任意等级 <code>p</code> 升到等级 <code>p + 1</code> 遵循以下规则：</p>

<ul>
	<li>如果 <code>p &lt; 70</code>，需要 <code>fastRate</code> 分钟。</li>
	<li>如果 <code>p &gt;= 70</code>，需要 <code>slowRate</code> 分钟。</li>
	<li>只有经过 <strong>完整的所需时间</strong> 后，等级才会提升。</li>
	<li>等级不能超过 100。</li>
</ul>

<p>返回 <code>t</code> 分钟内能达到的 <strong>最大</strong> 等级。</p>

<p>&nbsp;</p>
<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">x = 68, fastRate = 2, slowRate = 5, t = 9</span></p>

<p><strong>输出：</strong> <span class="example-io">71</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从等级 68 升到等级 70 需要 <code>2 + 2 = 4</code> 分钟。</li>
	<li>从等级 70 升到等级 71 又需要 5 分钟，总计 <code>4 + 5 = 9</code> 分钟。</li>
	<li>9 分钟已全部用完，因此无法再提升等级。</li>
	<li>所以，最大可达等级是 71。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">x = 70, fastRate = 2, slowRate = 5, t = 12</span></p>

<p><strong>输出：</strong> <span class="example-io">72</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从等级 70 升到等级 71 需要 5 分钟。</li>
	<li>从等级 71 升到等级 72 又需要 5 分钟，总计 <code>5 + 5 = 10</code> 分钟。</li>
	<li>剩余 2 分钟不足以达到等级 73。</li>
	<li>所以，最大可达等级是 72。</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= x &lt;= 100</code></li>
	<li><code>1 &lt;= fastRate &lt;= slowRate &lt;= 100</code></li>
	<li><code>1 &lt;= t &lt;= 1000</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：模拟

<!-- thinking:start -->

> **思考**
>
> 等级上限是 $100$，从 $x$ 出发最多再升 $100-x$ 级。每一级的耗时只由当前等级决定，按规则逐级模拟就能得到答案。
>
> 当前等级小于 $70$ 时，升一级需要 $\textit{fastRate}$ 分钟；否则需要 $\textit{slowRate}$ 分钟。剩余时间足够支付这一级时，扣除对应时间并把等级加一。
>
> 时间不够时停止。继续等待也不会再升级，此时的等级就是最大可达等级。等级已经是 $100$ 时同样停止。

<!-- thinking:end -->

我们从当前等级 $x$ 开始模拟。当 $x<100$ 时，若 $x<70$，下一级需要 $\textit{fastRate}$ 分钟，否则需要 $\textit{slowRate}$ 分钟。若剩余时间 $t$ 不足，则停止；否则扣除这段时间并将 $x$ 加一。循环结束后返回 $x$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。等级上限为 $100$，循环次数有常数上界。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def maxLevel(self, x: int, fastRate: int, slowRate: int, t: int) -> int:
        while x < 100:
            need = fastRate if x < 70 else slowRate
            if t < need:
                break
            t -= need
            x += 1
        return x
```

#### Java

```java
class Solution {
    public int maxLevel(int x, int fastRate, int slowRate, int t) {
        while (x < 100) {
            int need = x < 70 ? fastRate : slowRate;
            if (t < need) {
                break;
            }
            t -= need;
            x++;
        }
        return x;
    }
}
```

#### C++

```cpp
class Solution {
public:
    int maxLevel(int x, int fastRate, int slowRate, int t) {
        while (x < 100) {
            int need = x < 70 ? fastRate : slowRate;
            if (t < need) {
                break;
            }
            t -= need;
            x++;
        }
        return x;
    }
};
```

#### Go

```go
func maxLevel(x int, fastRate int, slowRate int, t int) int {
	for x < 100 {
		need := slowRate
		if x < 70 {
			need = fastRate
		}
		if t < need {
			break
		}
		t -= need
		x++
	}
	return x
}
```

#### TypeScript

```ts
function maxLevel(x: number, fastRate: number, slowRate: number, t: number): number {
    while (x < 100) {
        const need = x < 70 ? fastRate : slowRate;
        if (t < need) {
            break;
        }
        t -= need;
        x++;
    }
    return x;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
