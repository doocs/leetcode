---
comments: true
difficulty: Medium
rating: 1762
source: Biweekly Contest 195 Q2
tags:
    - Stack
    - Array
---

<!-- problem:start -->

# [4103. Remove Elements by Type and Color](https://leetcode.com/problems/remove-elements-by-type-and-color)

[中文文档](/solution/4100-4199/4103.Remove%20Elements%20by%20Type%20and%20Color/README.md)

## Description

<!-- description:start -->

<p>You are given three integer arrays <code>types</code>, <code>colors</code>, and <code>groupSize</code>, where <code>types</code> and <code>colors</code> have length <code>n</code>, and <code>groupSize</code> has length <code>m</code>.</p>

<ul>
	<li><code>types[i]</code> represents the type of the element at index <code>i</code>.</li>
	<li><code>colors[i]</code> represents the color of the element at index <code>i</code>.</li>
	<li><code>groupSize[t]</code> represents the required number of elements in a removable group of type <code>t</code>.</li>
</ul>

<p>In one operation, you may remove <strong>exactly</strong> <code>groupSize[t]</code> <strong>consecutive</strong> elements if all of them have type <code>t</code> and the <strong>same color</strong>.</p>

<p>After each removal, the remaining elements become <strong>adjacent</strong> again while maintaining their relative order.</p>

<p>Return <code>true</code> if it is possible to remove all elements using a sequence of valid operations. Otherwise, return <code>false</code>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">types = [0,1,1,0], colors = [5,3,3,5] , groupSize = [2,2]</span></p>

<p><strong>Output:</strong> <span class="example-io">true</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>First, remove the consecutive elements at indices 1 and 2. Both elements have type 1, color 3, and the group size is equal to <code>groupSize[1] = 2</code>.</li>
	<li>The remaining sequence is: <code>types = [0, 0]</code>, <code>colors = [5, 5]</code></li>
	<li>Now remove the two remaining elements. They have type 0, color 5, and the group size is equal to <code>groupSize[0] = 2</code>.</li>
	<li>All elements have been removed, so the answer is <code>true</code>.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">types = [0,1,0], colors = [9,9,9], groupSize = [3,2]</span></p>

<p><strong>Output:</strong> <span class="example-io">false</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>No valid operation can be performed because no consecutive group satisfies its required size.</li>
	<li>Therefore, it is impossible to remove all elements, so the answer is <code>false</code>.</li>
</ul>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">types = [2,0,1,2], colors = [7,5,4,7], groupSize = [3,1,2]</span></p>

<p><strong>Output:</strong> <span class="example-io">false</span></p>

<p><strong>Explanation:</strong>​​​​​​​</p>

<ul>
	<li>Remove the element at index 2. It has type 1, color 4, and forms a consecutive group of size <code>groupSize[1] = 1</code>.</li>
	<li>The remaining sequence is: <code>types = [2, 0, 2]</code>, <code>colors = [7, 5, 7]</code>.</li>
	<li>No further operations can be performed, so the answer is <code>false</code>.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= n == types.length == colors.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= m == groupSize.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= types[i] &lt;= m - 1</code></li>
	<li><code>1 &lt;= colors[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= groupSize[t] &lt;= n</code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Stack

<!-- thinking:start -->

> **Thinking**
>
> Deleting a finished group only exposes the two runs beside it, so the next deletion is still an adjacent run. Scanning the array again after every deletion is $O(n^2)$.
>
> An element whose group size is $1$ disappears as soon as it is read. A longer run is removed only when it reaches $\textit{groupSize}$, and that removal may complete the run underneath.
>
> A stack of type, color, and current length is enough. The stack is empty exactly when the whole array can be cleared.

<!-- thinking:end -->

Scan from left to right. An element with $\textit{groupSize}[t]=1$ is skipped. Otherwise, when the stack top has the same type and the same color, its count grows by one and the item is popped once the count reaches the required size. A different type or color pushes a new run of length $1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{types}$.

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
