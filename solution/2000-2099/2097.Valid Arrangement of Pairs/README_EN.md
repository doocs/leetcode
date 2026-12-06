---
comments: true
difficulty: Hard
rating: 2650
source: Weekly Contest 270 Q4
tags:
    - Depth-First Search
    - Graph
    - Array
    - Eulerian Path
    - Eulerian Circuit
    - Semi-Eulerian Graph
---

<!-- problem:start -->

# [2097. Valid Arrangement of Pairs](https://leetcode.com/problems/valid-arrangement-of-pairs)

[中文文档](/solution/2000-2099/2097.Valid%20Arrangement%20of%20Pairs/README.md)

## Description

<!-- description:start -->

<p>You are given a <strong>0-indexed</strong> 2D integer array <code>pairs</code> where <code>pairs[i] = [start<sub>i</sub>, end<sub>i</sub>]</code>. An arrangement of <code>pairs</code> is <strong>valid</strong> if for every index <code>i</code> where <code>1 &lt;= i &lt; pairs.length</code>, we have <code>end<sub>i-1</sub> == start<sub>i</sub></code>.</p>

<p>Return <em><strong>any</strong> valid arrangement of </em><code>pairs</code>.</p>

<p><strong>Note:</strong> The inputs will be generated such that there exists a valid arrangement of <code>pairs</code>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<pre>
<strong>Input:</strong> pairs = [[5,1],[4,5],[11,9],[9,4]]
<strong>Output:</strong> [[11,9],[9,4],[4,5],[5,1]]
<strong>Explanation:
</strong>This is a valid arrangement since end<sub>i-1</sub> always equals start<sub>i</sub>.
end<sub>0</sub> = 9 == 9 = start<sub>1</sub> 
end<sub>1</sub> = 4 == 4 = start<sub>2</sub>
end<sub>2</sub> = 5 == 5 = start<sub>3</sub>
</pre>

<p><strong class="example">Example 2:</strong></p>

<pre>
<strong>Input:</strong> pairs = [[1,3],[3,2],[2,1]]
<strong>Output:</strong> [[1,3],[3,2],[2,1]]
<strong>Explanation:</strong>
This is a valid arrangement since end<sub>i-1</sub> always equals start<sub>i</sub>.
end<sub>0</sub> = 3 == 3 = start<sub>1</sub>
end<sub>1</sub> = 2 == 2 = start<sub>2</sub>
The arrangements [[2,1],[1,3],[3,2]] and [[3,2],[2,1],[1,3]] are also valid.
</pre>

<p><strong class="example">Example 3:</strong></p>

<pre>
<strong>Input:</strong> pairs = [[1,2],[1,3],[2,1]]
<strong>Output:</strong> [[1,2],[2,1],[1,3]]
<strong>Explanation:</strong>
This is a valid arrangement since end<sub>i-1</sub> always equals start<sub>i</sub>.
end<sub>0</sub> = 2 == 2 = start<sub>1</sub>
end<sub>1</sub> = 1 == 1 = start<sub>2</sub>
</pre>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= pairs.length &lt;= 10<sup>5</sup></code></li>
	<li><code>pairs[i].length == 2</code></li>
	<li><code>0 &lt;= start<sub>i</sub>, end<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>start<sub>i</sub> != end<sub>i</sub></code></li>
	<li>No two pairs are exactly the same.</li>
	<li>There <strong>exists</strong> a valid arrangement of <code>pairs</code>.</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Eulerian Path

<!-- thinking:start -->

> **Thinking**
>
> $m$ reaches $10^5$, so permuting the pairs and checking the chain does not fit.
>
> A valid arrangement uses every directed edge once. The cost is finding that order.
>
> Each pair $[u,v]$ is an edge from $u$ to $v$, and such a path is guaranteed. The vertex whose out-degree is one more than its in-degree is the only start. If every vertex is balanced, any vertex with an outgoing edge works, and the code uses $\textit{pairs}[0][0]$.
>
> Unused outgoing edges therefore stay in adjacency lists. Hierholzer pops an edge, finishes the recursive walk, and records the edge on the way back. The answer is reversed once, because a dead end must be written before the walk returns to the branch.

<!-- thinking:end -->

Treat each pair as a directed edge and count the in-degree of every vertex. Scan the vertices that have outgoing edges. If some vertex has out-degree equal to its in-degree plus $1$, it is the start. Otherwise the start stays $\textit{pairs}[0][0]$.

Depth-first search from the start. While the current vertex still has an unused outgoing edge $(u,v)$, pop it, visit $v$ first, then append the edge. After the search the list is the reverse of the Eulerian path, so reverse it.

The time complexity is $O(m)$, and the space complexity is $O(m)$, where $m$ is the length of $\textit{pairs}$.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def validArrangement(self, pairs: list[list[int]]) -> list[list[int]]:
        g = defaultdict(list)
        indeg = defaultdict(int)
        for u, v in pairs:
            g[u].append(v)
            indeg[v] += 1

        start = pairs[0][0]
        for u, vs in g.items():
            if len(vs) == indeg[u] + 1:
                start = u
                break

        ans = []

        def dfs(u: int):
            while len(g[u]):
                v = g[u].pop()
                dfs(v)
                ans.append((u, v))

        dfs(start)
        ans.reverse()
        return ans
```

#### Java

```java
class Solution {
    Map<Integer, List<Integer>> g = new HashMap<>();
    List<int[]> ans = new ArrayList<>();

    public int[][] validArrangement(int[][] pairs) {
        Map<Integer, Integer> indeg = new HashMap<>();
        for (int[] p : pairs) {
            g.computeIfAbsent(p[0], k -> new ArrayList<>()).add(p[1]);
            indeg.merge(p[1], 1, Integer::sum);
        }

        int start = pairs[0][0];
        for (int u : g.keySet()) {
            if (g.get(u).size() == indeg.getOrDefault(u, 0) + 1) {
                start = u;
                break;
            }
        }

        dfs(start);
        Collections.reverse(ans);
        return ans.toArray(new int[ans.size()][]);
    }

    private void dfs(int u) {
        List<Integer> vs = g.get(u);
        while (vs != null && !vs.isEmpty()) {
            int v = vs.remove(vs.size() - 1);
            dfs(v);
            ans.add(new int[] {u, v});
        }
    }
}
```

#### C++

```cpp
class Solution {
public:
    vector<vector<int>> validArrangement(vector<vector<int>>& pairs) {
        unordered_map<int, vector<pair<int, int>>> g;
        unordered_map<int, int> indeg;

        for (int i = 0; i < pairs.size(); i++) {
            int u = pairs[i][0], v = pairs[i][1];
            g[u].emplace_back(v, i);
            indeg[v]++;
        }

        int start = pairs[0][0];
        for (auto& [u, vs] : g) {
            if (vs.size() == indeg[u] + 1) {
                start = u;
                break;
            }
        }

        vector<vector<int>> ans;
        auto dfs = [&](this auto&& dfs, int u) -> void {
            while (!g[u].empty()) {
                auto [v, i] = g[u].back();
                g[u].pop_back();
                dfs(v);
                ans.push_back(pairs[i]);
            }
        };

        dfs(start);
        ranges::reverse(ans);
        return ans;
    }
};
```

#### Go

```go
func validArrangement(pairs [][]int) [][]int {
	g := map[int][]int{}
	indeg := map[int]int{}

	for _, p := range pairs {
		u, v := p[0], p[1]
		g[u] = append(g[u], v)
		indeg[v]++
	}

	start := pairs[0][0]
	for u, vs := range g {
		if len(vs) == indeg[u]+1 {
			start = u
			break
		}
	}

	ans := [][]int{}
	var dfs func(int)
	dfs = func(u int) {
		for len(g[u]) > 0 {
			vs := g[u]
			v := vs[len(vs)-1]
			g[u] = vs[:len(vs)-1]
			dfs(v)
			ans = append(ans, []int{u, v})
		}
	}

	dfs(start)

	for i, j := 0, len(ans)-1; i < j; i, j = i+1, j-1 {
		ans[i], ans[j] = ans[j], ans[i]
	}
	return ans
}
```

#### TypeScript

```ts
function validArrangement(pairs: number[][]): number[][] {
    const g = new Map<number, number[]>();
    const indeg = new Map<number, number>();

    for (const [u, v] of pairs) {
        if (!g.has(u)) {
            g.set(u, []);
        }
        g.get(u)!.push(v);
        indeg.set(v, (indeg.get(v) || 0) + 1);
    }

    let start = pairs[0][0];
    for (const [u, vs] of g) {
        if (vs.length === (indeg.get(u) || 0) + 1) {
            start = u;
            break;
        }
    }

    const ans: number[][] = [];
    const dfs = (u: number): void => {
        const vs = g.get(u);
        while (vs && vs.length > 0) {
            const v = vs.pop()!;
            dfs(v);
            ans.push([u, v]);
        }
    };

    dfs(start);
    ans.reverse();
    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
