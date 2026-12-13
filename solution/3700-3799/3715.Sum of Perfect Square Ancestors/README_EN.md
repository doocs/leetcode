---
comments: true
difficulty: Hard
rating: 2235
source: Weekly Contest 471 Q4
tags:
    - Tree
    - Depth-First Search
    - Array
    - Hash Table
    - Math
    - Counting
    - Number Theory
---

<!-- problem:start -->

# [3715. Sum of Perfect Square Ancestors](https://leetcode.com/problems/sum-of-perfect-square-ancestors)

[中文文档](/solution/3700-3799/3715.Sum%20of%20Perfect%20Square%20Ancestors/README.md)

## Description

<!-- description:start -->

<p>You are given an integer <code>n</code> and an undirected tree rooted at node 0 with <code>n</code> nodes numbered from 0 to <code>n - 1</code>. This is represented by a 2D array <code>edges</code> of length <code>n - 1</code>, where <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> indicates an undirected edge between nodes <code>u<sub>i</sub></code> and <code>v<sub>i</sub></code>.</p>

<p>You are also given an integer array <code>nums</code>, where <code>nums[i]</code> is the positive integer assigned to node <code>i</code>.</p>

<p>Define a value <code>t<sub>i</sub></code> as the number of <strong>ancestors</strong> of node <code>i</code> such that the product <code>nums[i] * nums[ancestor]</code> is a <strong><span data-keyword="perfect-square">perfect square</span></strong>.</p>

<p>Return the sum of all <code>t<sub>i</sub></code> values for all nodes <code>i</code> in range <code>[1, n - 1]</code>.</p>

<p><strong>Note</strong>:</p>

<ul>
	<li>In a rooted tree, the <strong>ancestors</strong> of node <code>i</code> are all nodes on the path from node <code>i</code> to the root node 0, <strong>excluding</strong> <code>i</code> itself.</li>
</ul>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">n = 3, edges = [[0,1],[1,2]], nums = [2,8,2]</span></p>

<p><strong>Output:</strong> <span class="example-io">3</span></p>

<p><strong>Explanation:</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code><strong>i</strong></code></th>
			<th style="border: 1px solid black;"><strong>Ancestors</strong></th>
			<th style="border: 1px solid black;"><code><strong>nums[i] * nums[ancestor]</strong></code></th>
			<th style="border: 1px solid black;">Square Check</th>
			<th style="border: 1px solid black;"><code><strong>t<sub>i</sub></strong></code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[0]</td>
			<td style="border: 1px solid black;"><code>nums[1] * nums[0] = 8 * 2 = 16</code></td>
			<td style="border: 1px solid black;">16 is a perfect square</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[1, 0]</td>
			<td style="border: 1px solid black;"><code>nums[2] * nums[1] = 2 * 8 = 16</code><br />
			<code>nums[2] * nums[0] = 2 * 2 = 4</code></td>
			<td style="border: 1px solid black;">Both 4 and 16 are perfect squares</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>

<p>Thus, the total number of valid ancestor pairs across all non-root nodes is <code>1 + 2 = 3</code>.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">n = 3, edges = [[0,1],[0,2]], nums = [1,2,4]</span></p>

<p><strong>Output:</strong> <span class="example-io">1</span></p>

<p><strong>Explanation:</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code><strong>i</strong></code></th>
			<th style="border: 1px solid black;"><strong>Ancestors</strong></th>
			<th style="border: 1px solid black;"><code><strong>nums[i] * nums[ancestor]</strong></code></th>
			<th style="border: 1px solid black;">Square Check</th>
			<th style="border: 1px solid black;"><code><strong>t<sub>i</sub></strong></code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[0]</td>
			<td style="border: 1px solid black;"><code>nums[1] * nums[0] = 2 * 1 = 2</code></td>
			<td style="border: 1px solid black;">2 is <strong>not</strong> a perfect square</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[0]</td>
			<td style="border: 1px solid black;"><code>nums[2] * nums[0] = 4 * 1 = 4</code></td>
			<td style="border: 1px solid black;">4 is a perfect square</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p data-end="996" data-start="929">Thus, the total number of valid ancestor pairs across all non-root nodes is 1.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">n = 4, edges = [[0,1],[0,2],[1,3]], nums = [1,2,9,4]</span></p>

<p><strong>Output:</strong> <span class="example-io">2</span></p>

<p><strong>Explanation:</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><strong>Ancestors</strong></th>
			<th style="border: 1px solid black;"><code><strong>nums[i] * nums[ancestor]</strong></code></th>
			<th style="border: 1px solid black;">Square Check</th>
			<th style="border: 1px solid black;"><code><strong>t<sub>i</sub></strong></code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[0]</td>
			<td style="border: 1px solid black;"><code>nums[1] * nums[0] = 2 * 1 = 2</code></td>
			<td style="border: 1px solid black;">2 is <strong>not</strong> a perfect square</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[0]</td>
			<td style="border: 1px solid black;"><code>nums[2] * nums[0] = 9 * 1 = 9</code></td>
			<td style="border: 1px solid black;">9 is a perfect square</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">[1, 0]</td>
			<td style="border: 1px solid black;"><code>nums[3] * nums[1] = 4 * 2 = 8</code><br />
			<code>nums[3] * nums[0] = 4 * 1 = 4</code></td>
			<td style="border: 1px solid black;">Only 4 is a perfect square</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p>Thus, the total number of valid ancestor pairs across all non-root nodes is <code>0 + 1 + 1 = 2</code>.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>nums.length == n</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li>The input is generated such that <code>edges</code> represents a valid tree.</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Square-Free Kernel and DFS

<!-- thinking:start -->

> **Thinking**
>
> $n\le 10^5$ forbids walking to the root from every node. The product $\textit{nums}[i]\cdot \textit{nums}[\textit{anc}]$ is a square iff the two values share the same square-free kernel. A DFS maintains a frequency map of kernels on the root-to-node path, adding on entry and rolling back on exit.

<!-- thinking:end -->

The product of two positive integers is a perfect square if and only if the two numbers have the same square-free kernel. Factor $x$ and keep only the primes with odd exponents; their product is the kernel of $x$. A perfect square has kernel $1$.

Sieve the least prime factor of every integer in $[1, M]$, where $M = 10^5$. Then factor $\textit{nums}[i]$ by that table, multiply in each prime whose exponent is odd, and write the kernel back to $\textit{nums}[i]$.

Each edge is undirected, so the adjacency list stores both directions. Depth-first search from root $0$ keeps a hash map $\textit{freq}$ of how many times each kernel appears on the path from the root. On entering node $i$, $\textit{freq}[\textit{nums}[i]]$ ancestors already on the path form a perfect square with $\textit{nums}[i]$, so add that count to the answer and then increment the kernel's count. Decrement it after the subtree is finished. The depth can be $n$, which overflows a recursive call stack, so an explicit stack simulates entry and backtracking.

The time complexity is $O(M \log \log M + n \log M)$ and the space complexity is $O(M + n)$, where $n$ is the number of nodes and $M$ is the upper bound of $\textit{nums}[i]$.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def sumOfAncestors(self, n: int, edges: list[list[int]], nums: list[int]) -> int:
        m = 100000
        spf = list(range(m + 1))
        i = 2
        while i * i <= m:
            if spf[i] == i:
                for j in range(i * i, m + 1, i):
                    if spf[j] == j:
                        spf[j] = i
            i += 1

        def shrink(x: int) -> int:
            res = 1
            while x > 1:
                p = spf[x]
                cnt = 0
                while x % p == 0:
                    x //= p
                    cnt += 1
                if cnt % 2:
                    res *= p
            return res

        for i in range(n):
            nums[i] = shrink(nums[i])
        g = [[] for _ in range(n)]
        for a, b in edges:
            g[a].append(b)
            g[b].append(a)
        freq = Counter()
        ans = 0
        stk = [(0, -1, 0)]
        while stk:
            i, fa, state = stk.pop()
            if state == 0:
                ans += freq[nums[i]]
                freq[nums[i]] += 1
                stk.append((i, fa, 1))
                for j in g[i]:
                    if j != fa:
                        stk.append((j, i, 0))
            else:
                freq[nums[i]] -= 1
        return ans
```

#### Java

```java
class Solution {
    public long sumOfAncestors(int n, int[][] edges, int[] nums) {
        final int m = 100000;
        int[] spf = new int[m + 1];
        for (int i = 1; i <= m; ++i) {
            spf[i] = i;
        }
        for (int i = 2; i * i <= m; ++i) {
            if (spf[i] != i) {
                continue;
            }
            for (int j = i * i; j <= m; j += i) {
                if (spf[j] == j) {
                    spf[j] = i;
                }
            }
        }
        for (int i = 0; i < n; ++i) {
            nums[i] = shrink(spf, nums[i]);
        }
        List<Integer>[] g = new ArrayList[n];
        Arrays.setAll(g, k -> new ArrayList<>());
        for (int[] e : edges) {
            g[e[0]].add(e[1]);
            g[e[1]].add(e[0]);
        }
        Map<Integer, Integer> freq = new HashMap<>();
        long ans = 0;
        Deque<int[]> stk = new ArrayDeque<>();
        stk.push(new int[] {0, -1, 0});
        while (!stk.isEmpty()) {
            int[] cur = stk.pop();
            int i = cur[0], fa = cur[1], state = cur[2];
            if (state == 0) {
                ans += freq.getOrDefault(nums[i], 0);
                freq.merge(nums[i], 1, Integer::sum);
                stk.push(new int[] {i, fa, 1});
                for (int j : g[i]) {
                    if (j != fa) {
                        stk.push(new int[] {j, i, 0});
                    }
                }
            } else {
                freq.merge(nums[i], -1, Integer::sum);
            }
        }
        return ans;
    }

    private int shrink(int[] spf, int x) {
        int res = 1;
        while (x > 1) {
            int p = spf[x];
            int cnt = 0;
            while (x % p == 0) {
                x /= p;
                ++cnt;
            }
            if (cnt % 2 == 1) {
                res *= p;
            }
        }
        return res;
    }
}
```

#### C++

```cpp
class Solution {
public:
    long long sumOfAncestors(int n, vector<vector<int>>& edges, vector<int>& nums) {
        const int m = 100000;
        spf.resize(m + 1);
        for (int i = 1; i <= m; ++i) {
            spf[i] = i;
        }
        for (int i = 2; i * i <= m; ++i) {
            if (spf[i] != i) {
                continue;
            }
            for (int j = i * i; j <= m; j += i) {
                if (spf[j] == j) {
                    spf[j] = i;
                }
            }
        }
        for (int i = 0; i < n; ++i) {
            nums[i] = shrink(nums[i]);
        }
        g.assign(n, {});
        for (const auto& e : edges) {
            g[e[0]].push_back(e[1]);
            g[e[1]].push_back(e[0]);
        }
        freq.clear();
        ans = 0;
        vector<array<int, 3>> stk{{0, -1, 0}};
        while (!stk.empty()) {
            auto cur = stk.back();
            stk.pop_back();
            int i = cur[0], fa = cur[1], state = cur[2];
            if (state == 0) {
                ans += freq[nums[i]];
                ++freq[nums[i]];
                stk.push_back({i, fa, 1});
                for (int j : g[i]) {
                    if (j != fa) {
                        stk.push_back({j, i, 0});
                    }
                }
            } else {
                --freq[nums[i]];
            }
        }
        return ans;
    }

private:
    vector<int> spf;
    vector<vector<int>> g;
    unordered_map<int, int> freq;
    long long ans = 0;

    int shrink(int x) {
        int res = 1;
        while (x > 1) {
            int p = spf[x];
            int cnt = 0;
            while (x % p == 0) {
                x /= p;
                ++cnt;
            }
            if (cnt % 2) {
                res *= p;
            }
        }
        return res;
    }
};
```

#### Go

```go
func sumOfAncestors(n int, edges [][]int, nums []int) int64 {
	m := 100000
	spf := make([]int, m+1)
	for i := 1; i <= m; i++ {
		spf[i] = i
	}
	for i := 2; i*i <= m; i++ {
		if spf[i] != i {
			continue
		}
		for j := i * i; j <= m; j += i {
			if spf[j] == j {
				spf[j] = i
			}
		}
	}
	shrink := func(x int) int {
		res := 1
		for x > 1 {
			p := spf[x]
			cnt := 0
			for x%p == 0 {
				x /= p
				cnt++
			}
			if cnt%2 == 1 {
				res *= p
			}
		}
		return res
	}
	for i := 0; i < n; i++ {
		nums[i] = shrink(nums[i])
	}
	g := make([][]int, n)
	for _, e := range edges {
		g[e[0]] = append(g[e[0]], e[1])
		g[e[1]] = append(g[e[1]], e[0])
	}
	freq := map[int]int{}
	var ans int64
	stk := [][3]int{{0, -1, 0}}
	for len(stk) > 0 {
		cur := stk[len(stk)-1]
		stk = stk[:len(stk)-1]
		i, fa, state := cur[0], cur[1], cur[2]
		if state == 0 {
			ans += int64(freq[nums[i]])
			freq[nums[i]]++
			stk = append(stk, [3]int{i, fa, 1})
			for _, j := range g[i] {
				if j != fa {
					stk = append(stk, [3]int{j, i, 0})
				}
			}
		} else {
			freq[nums[i]]--
		}
	}
	return ans
}
```

#### TypeScript

```ts
function sumOfAncestors(n: number, edges: number[][], nums: number[]): number {
    const m = 100000;
    const spf = Array.from({ length: m + 1 }, (_, i) => i);
    for (let i = 2; i * i <= m; ++i) {
        if (spf[i] !== i) {
            continue;
        }
        for (let j = i * i; j <= m; j += i) {
            if (spf[j] === j) {
                spf[j] = i;
            }
        }
    }
    const shrink = (x: number): number => {
        let res = 1;
        while (x > 1) {
            const p = spf[x];
            let cnt = 0;
            while (x % p === 0) {
                x = Math.floor(x / p);
                ++cnt;
            }
            if (cnt % 2 === 1) {
                res *= p;
            }
        }
        return res;
    };
    for (let i = 0; i < n; ++i) {
        nums[i] = shrink(nums[i]);
    }
    const g: number[][] = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) {
        g[a].push(b);
        g[b].push(a);
    }
    const freq = new Map<number, number>();
    let ans = 0;
    const stk: number[][] = [[0, -1, 0]];
    while (stk.length) {
        const cur = stk.pop()!;
        const i = cur[0],
            fa = cur[1],
            state = cur[2];
        if (state === 0) {
            ans += freq.get(nums[i]) ?? 0;
            freq.set(nums[i], (freq.get(nums[i]) ?? 0) + 1);
            stk.push([i, fa, 1]);
            for (const j of g[i]) {
                if (j !== fa) {
                    stk.push([j, i, 0]);
                }
            }
        } else {
            freq.set(nums[i], (freq.get(nums[i]) ?? 0) - 1);
        }
    }
    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
