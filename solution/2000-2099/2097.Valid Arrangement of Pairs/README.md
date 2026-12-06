---
comments: true
difficulty: 困难
rating: 2650
source: 第 270 场周赛 Q4
tags:
    - 深度优先搜索
    - 图
    - 数组
    - 欧拉路径
    - 欧拉回路
    - 半欧拉图
---

<!-- problem:start -->

# [2097. 合法重新排列数对](https://leetcode.cn/problems/valid-arrangement-of-pairs)

[English Version](/solution/2000-2099/2097.Valid%20Arrangement%20of%20Pairs/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的二维整数数组&nbsp;<code>pairs</code>&nbsp;，其中&nbsp;<code>pairs[i] = [start<sub>i</sub>, end<sub>i</sub>]</code>&nbsp;。如果 <code>pairs</code>&nbsp;的一个重新排列，满足对每一个下标 <code>i</code> （&nbsp;<code>1 &lt;= i &lt; pairs.length</code>&nbsp;）都有&nbsp;<code>end<sub>i-1</sub> == start<sub>i</sub></code><sub> </sub>，那么我们就认为这个重新排列是&nbsp;<code>pairs</code> 的一个 <strong>合法重新排列</strong> 。</p>

<p>请你返回 <strong>任意一个</strong>&nbsp;<code>pairs</code> 的合法重新排列。</p>

<p><b>注意：</b>数据保证至少存在一个 <code>pairs</code>&nbsp;的合法重新排列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>pairs = [[5,1],[4,5],[11,9],[9,4]]
<b>输出：</b>[[11,9],[9,4],[4,5],[5,1]]
<strong>解释：
</strong>输出的是一个合法重新排列，因为每一个 end<sub>i-1</sub> 都等于 start<sub>i</sub>&nbsp;。
end<sub>0</sub> = 9 == 9 = start<sub>1</sub> 
end<sub>1</sub> = 4 == 4 = start<sub>2</sub>
end<sub>2</sub> = 5 == 5 = start<sub>3</sub>
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>pairs = [[1,3],[3,2],[2,1]]
<b>输出：</b>[[1,3],[3,2],[2,1]]
<strong>解释：</strong>
输出的是一个合法重新排列，因为每一个 end<sub>i-1</sub> 都等于 start<sub>i</sub>&nbsp;。
end<sub>0</sub> = 3 == 3 = start<sub>1</sub>
end<sub>1</sub> = 2 == 2 = start<sub>2</sub>
重新排列后的数组 [[2,1],[1,3],[3,2]] 和 [[3,2],[2,1],[1,3]] 都是合法的。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>pairs = [[1,2],[1,3],[2,1]]
<b>输出：</b>[[1,2],[2,1],[1,3]]
<strong>解释：</strong>
输出的是一个合法重新排列，因为每一个 end<sub>i-1</sub> 都等于 start<sub>i</sub>&nbsp;。
end<sub>0</sub> = 2 == 2 = start<sub>1</sub>
end<sub>1</sub> = 1 == 1 = start<sub>2</sub>
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= pairs.length &lt;= 10<sup>5</sup></code></li>
	<li><code>pairs[i].length == 2</code></li>
	<li><code>0 &lt;= start<sub>i</sub>, end<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>start<sub>i</sub> != end<sub>i</sub></code></li>
	<li><code>pairs</code>&nbsp;中不存在一模一样的数对。</li>
	<li>至少 <strong>存在</strong> 一个合法的&nbsp;<code>pairs</code>&nbsp;重新排列。</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：欧拉路径

<!-- thinking:start -->

> **思考**
>
> $m$ 达到 $10^5$，把数对全排列再检查首尾相接无法通过。
>
> 合法排列要求每条有向边恰好用一次，开销在寻找这条顺序。
>
> 每个数对 $[u,v]$ 是从 $u$ 到 $v$ 的边，题目保证存在欧拉路径。出度比入度多 $1$ 的点是唯一起点。若所有点出入度相等，从任意有出边的点出发都可以，代码取 $\textit{pairs}[0][0]$。
>
> 因此用邻接表保存尚未使用的出边。Hierholzer 先弹出一条边并递归走完，返回后再把这条边记入答案，最后整体反转。后序记录是因为死胡同必须先写入，回到分叉点再走剩下的边。

<!-- thinking:end -->

我们把每个数对看成一条有向边，并统计每个点的入度。遍历所有有出边的点，若某个点的出度等于入度加 $1$，就把它当作起点；否则起点保持为 $\textit{pairs}[0][0]$。

从起点做深度优先搜索。当前点仍有未使用的出边 $(u,v)$ 时，弹出这条边，先递归访问 $v$，再把边追加到答案末尾。递归结束后答案是欧拉路径的逆序，反转后即得合法排列。

时间复杂度 $O(m)$，空间复杂度 $O(m)$。其中 $m$ 是 $\textit{pairs}$ 的长度。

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
