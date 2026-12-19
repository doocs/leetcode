---
comments: true
difficulty: 中等
rating: 1762
source: 第 195 场双周赛 Q2
tags:
    - 栈
    - 数组
---

<!-- problem:start -->

# [4103. 按类型和颜色删除元素](https://leetcode.cn/problems/remove-elements-by-type-and-color)

[English Version](/solution/4100-4199/4103.Remove%20Elements%20by%20Type%20and%20Color/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你三个整数数组 <code>types</code>、<code>colors</code> 和 <code>groupSize</code>，其中 <code>types</code> 和 <code>colors</code> 的长度为 <code>n</code>，<code>groupSize</code> 的长度为 <code>m</code>。</p>

<ul>
	<li><code>types[i]</code> 表示下标 <code>i</code> 处元素的类型。</li>
	<li><code>colors[i]</code> 表示下标 <code>i</code> 处元素的颜色。</li>
	<li><code>groupSize[t]</code> 表示类型为 <code>t</code> 的删除组需要的元素数量。</li>
</ul>

<p>在一次操作中，如果 <strong>恰好</strong>&nbsp;<code>groupSize[t]</code> 个&nbsp;<strong>连续&nbsp;</strong>元素都具有类型 <code>t</code> 且颜色&nbsp;<strong>相同&nbsp;</strong>，你可以将它们移除。</p>

<p>在每次移除后，剩余的元素会重新&nbsp;<strong>相邻&nbsp;</strong>，同时保持它们的相对顺序。</p>

<p>如果可以通过一系列有效操作移除所有元素，返回 <code>true</code>。否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">types = [0,1,1,0], colors = [5,3,3,5] , groupSize = [2,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>首先，移除下标 1 和 2 处的连续元素。这两个元素的类型均为 1，颜色均为 3，且组大小等于 <code>groupSize[1] = 2</code>。</li>
	<li>剩余的序列为：<code>types = [0, 0]</code>，<code>colors = [5, 5]</code></li>
	<li>现在移除剩下的两个元素。它们的类型为 0，颜色为 5，且组大小等于 <code>groupSize[0] = 2</code>。</li>
	<li>所有元素已被移除，因此答案是 <code>true</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">types = [0,1,0], colors = [9,9,9], groupSize = [3,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>无法执行任何有效操作，因为没有一个连续组满足其所需的大小。</li>
	<li>因此，无法移除所有元素，所以答案是 <code>false</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">types = [2,0,1,2], colors = [7,5,4,7], groupSize = [3,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>移除下标 2 处的元素。它的类型为 1，颜色为 4，并形成一个大小为 <code>groupSize[1] = 1</code> 的连续组。</li>
	<li>剩余的序列为：<code>types = [2, 0, 2]</code>，<code>colors = [7, 5, 7]</code>。</li>
	<li>无法再执行进一步的操作，因此答案是 <code>false</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == types.length == colors.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= m == groupSize.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= types[i] &lt;= m - 1</code></li>
	<li><code>1 &lt;= colors[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= groupSize[t] &lt;= n</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：栈

<!-- thinking:start -->

> **思考**
>
> 删掉一整组以后，露出来的仍然是相邻的两段，所以下一次能删的也是相邻段。每次删除都重新扫描是 $O(n^2)$。
>
> 组大小为 $1$ 的元素一读到就消失。更长的组要凑满 $\textit{groupSize}$ 才删，删掉以后还可能接着让前一段凑满。
>
> 栈里记下类型、颜色和已经连续出现的个数即可。栈空，当且仅当整个数组能被清空。

<!-- thinking:end -->

从左到右扫描。 $\textit{groupSize}[t]=1$ 的元素直接跳过。否则若栈顶的类型和颜色都相同，就把个数加一，凑满要求的长度就弹出。类型或颜色不同时，压入一个长度为 $1$ 的新段。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是 $\textit{types}$ 的长度。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def canRemoveAll(
        self, types: list[int], colors: list[int], groupSize: list[int]
    ) -> bool:
        st = []  # stores [type, color, count]

        for t, c in zip(types, colors):
            req = groupSize[t]
            if req == 1:
                continue

            if st and st[-1][0] == t and st[-1][1] == c:
                st[-1][2] += 1
                if st[-1][2] == req:
                    st.pop()
            else:
                st.append([t, c, 1])

        return not st
```

#### Java

```java
class Solution {
    public boolean canRemoveAll(int[] types, int[] colors, int[] groupSize) {
        int n = types.length;
        int[] stT = new int[n];
        int[] stC = new int[n];
        int[] stCnt = new int[n];
        int top = -1;

        for (int i = 0; i < n; i++) {
            int t = types[i];
            if (groupSize[t] == 1) continue;
            int c = colors[i];

            if (top >= 0 && stT[top] == t && stC[top] == c) {
                if (++stCnt[top] == groupSize[t]) {
                    top--;
                }
            } else {
                top++;
                stT[top] = t;
                stC[top] = c;
                stCnt[top] = 1;
            }
        }

        return top == -1;
    }
}
```

#### C++

```cpp
struct Element {
    int t;
    int c;
    int cnt;
};

class Solution {
public:
    bool canRemoveAll(vector<int>& types, vector<int>& colors, vector<int>& groupSize) {
        int n = types.size();
        vector<Element> st(n);
        int top = -1;

        for (int i = 0; i < n; ++i) {
            int t = types[i];
            if (groupSize[t] == 1) continue;
            int c = colors[i];

            if (top >= 0 && st[top].t == t && st[top].c == c) {
                if (++st[top].cnt == groupSize[t]) {
                    --top;
                }
            } else {
                ++top;
                st[top] = {t, c, 1};
            }
        }

        return top == -1;
    }
};
```

#### Go

```go
func canRemoveAll(types []int, colors []int, groupSize []int) bool {
	n := len(types)
	type element struct {
		t, c, cnt int
	}
	st := make([]element, n)
	top := -1

	for i := 0; i < n; i++ {
		t := types[i]
		if groupSize[t] == 1 {
			continue
		}
		c := colors[i]

		if top >= 0 && st[top].t == t && st[top].c == c {
			st[top].cnt++
			if st[top].cnt == groupSize[t] {
				top--
			}
		} else {
			top++
			st[top] = element{t: t, c: c, cnt: 1}
		}
	}

	return top == -1
}
```

#### TypeScript

```ts
function canRemoveAll(types: number[], colors: number[], groupSize: number[]): boolean {
    const n = types.length;
    const stT = new Int32Array(n);
    const stC = new Int32Array(n);
    const stCnt = new Int32Array(n);
    let top = -1;

    for (let i = 0; i < n; i++) {
        const t = types[i];
        if (groupSize[t] === 1) continue;
        const c = colors[i];

        if (top >= 0 && stT[top] === t && stC[top] === c) {
            if (++stCnt[top] === groupSize[t]) {
                top--;
            }
        } else {
            top++;
            stT[top] = t;
            stC[top] = c;
            stCnt[top] = 1;
        }
    }

    return top === -1;
}
```

#### JavaScript

```js
/**
 * @param {number[]} types
 * @param {number[]} colors
 * @param {number[]} groupSize
 * @return {boolean}
 */
var canRemoveAll = function (types, colors, groupSize) {
    const n = types.length;
    const stT = new Int32Array(n);
    const stC = new Int32Array(n);
    const stCnt = new Int32Array(n);
    let top = -1;

    for (let i = 0; i < n; i++) {
        const t = types[i];
        if (groupSize[t] === 1) continue;
        const c = colors[i];

        if (top >= 0 && stT[top] === t && stC[top] === c) {
            if (++stCnt[top] === groupSize[t]) {
                top--;
            }
        } else {
            top++;
            stT[top] = t;
            stC[top] = c;
            stCnt[top] = 1;
        }
    }

    return top === -1;
};
```

#### C#

```cs
public class Solution {
    public bool CanRemoveAll(int[] types, int[] colors, int[] groupSize) {
        int n = types.Length;
        int[] stT = new int[n];
        int[] stC = new int[n];
        int[] stCnt = new int[n];
        int top = -1;

        for (int i = 0; i < n; i++) {
            int t = types[i];
            if (groupSize[t] == 1) continue;
            int c = colors[i];

            if (top >= 0 && stT[top] == t && stC[top] == c) {
                if (++stCnt[top] == groupSize[t]) {
                    top--;
                }
            } else {
                top++;
                stT[top] = t;
                stC[top] = c;
                stCnt[top] = 1;
            }
        }

        return top == -1;
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
