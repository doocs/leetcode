---
comments: true
difficulty: Easy
---

<!-- problem:start -->

# [4153. Maximum Reachable Level](https://leetcode.com/problems/maximum-reachable-level)

[中文文档](/solution/4100-4199/4153.Maximum%20Reachable%20Level/README.md)

## Description

<!-- description:start -->

<p>You are given four integers <code>x</code>, <code>fastRate</code>, <code>slowRate</code>, and <code>t</code>, where <code>x</code> is the current level and <code>t</code> is the total available time in minutes.</p>

<p>Advancing from any level <code>p</code> to level <code>p + 1</code> follows these rules:</p>

<ul>
	<li>It takes <code>fastRate</code> minutes if <code>p &lt; 70</code>.</li>
	<li>It takes <code>slowRate</code> minutes if <code>p &gt;= 70</code>.</li>
	<li>A level is gained only after its <strong>full required time</strong> has elapsed.</li>
	<li>The level cannot exceed 100.</li>
</ul>

<p>Return the <strong>maximum</strong> level achievable within <code>t</code> minutes.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">x = 68, fastRate = 2, slowRate = 5, t = 9</span></p>

<p><strong>Output:</strong> <span class="example-io">71</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Advancing from level 68 to level 70 takes <code>2 + 2 = 4</code> minutes.</li>
	<li>Advancing from level 70 to level 71 takes another 5 minutes, bringing the total to <code>4 + 5 = 9</code> minutes.</li>
	<li>All 9 minutes are used, so no further level can be gained.</li>
	<li>Therefore, the maximum achievable level is 71.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">x = 70, fastRate = 2, slowRate = 5, t = 12</span></p>

<p><strong>Output:</strong> <span class="example-io">72</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Advancing from level 70 to level 71 takes 5 minutes.</li>
	<li>Advancing from level 71 to level 72 takes another 5 minutes, bringing the total to <code>5 + 5 = 10</code> minutes.</li>
	<li>The remaining 2 minutes are insufficient to reach level 73.</li>
	<li>Therefore, the maximum achievable level is 72.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= x &lt;= 100</code></li>
	<li><code>1 &lt;= fastRate &lt;= slowRate &lt;= 100</code></li>
	<li><code>1 &lt;= t &lt;= 1000</code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Simulation

<!-- thinking:start -->

> **Thinking**
>
> The level cannot exceed $100$, so at most $100-x$ further levels can be gained from $x$. The time needed for the next level depends only on the current level, so simulating one level at a time is enough.
>
> If the current level is less than $70$, the next level costs $\textit{fastRate}$ minutes; otherwise it costs $\textit{slowRate}$ minutes. When the remaining time can pay for that level, subtract the cost and increase the level by one.
>
> Stop when the remaining time is insufficient. Waiting longer cannot raise the level further, so the current level is the maximum reachable one. The same stop applies once the level is already $100$.

<!-- thinking:end -->

We simulate from the current level $x$. While $x<100$, the next level costs $\textit{fastRate}$ minutes if $x<70$, and $\textit{slowRate}$ minutes otherwise. If the remaining time $t$ is insufficient, we stop; otherwise we subtract that cost and increase $x$ by one. After the loop ends, return $x$.

The time complexity is $O(1)$, and the space complexity is $O(1)$. The level is capped at $100$, so the loop runs a constant number of times.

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
