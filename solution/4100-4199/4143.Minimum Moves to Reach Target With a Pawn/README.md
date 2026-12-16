---
comments: true
difficulty: 困难
---

<!-- problem:start -->

# [4143. 用兵到达目标所需的最小移动次数 🔒](https://leetcode.cn/problems/minimum-moves-to-reach-target-with-a-pawn)

[English Version](/solution/4100-4199/4143.Minimum%20Moves%20to%20Reach%20Target%20With%20a%20Pawn/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你两个整数数组 <code>start</code> 和 <code>target</code>，其中 <code>start = [startRow, startCol]</code> 表示兵（Pawn）的起始位置，<code>target = [targetRow, targetCol]</code> 表示 8 × 8 棋盘上的目标单元格。</p>

<p>行从下到上编号为 1 到 8，列从左到右编号为 1 到 8。</p>

<p>棋盘上没有其他棋子。</p>

<p>兵从 <code>(startRow, startCol)</code> 出发，必须按照以下规则到达 <code>(targetRow, targetCol)</code>：</p>

<ul>
	<li>兵只能&nbsp;<strong>向前&nbsp;</strong>移动，即其行号增加。</li>
	<li>兵在同一列中向前移动。在第一步移动时，如果 <code>startRow == 2</code>，它可以向前移动 <strong>1 行或 2 行</strong>；否则，它每次&nbsp;<strong>只能&nbsp;</strong>向前移动 1 行。</li>
	<li>兵不能&nbsp;<strong>斜向&nbsp;</strong>移动。</li>
	<li>当兵到达第 8 行时，它会立即升变为玩家所选择的车（Rook）、马（Knight）、象（Bishop）或后（Queen）之一。</li>
</ul>

<p><strong>升变后的棋子</strong>按以下方式移动：</p>

<figure style="display: inline-block; margin: 0 10px;"><img alt="Rook" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4143.Minimum%20Moves%20to%20Reach%20Target%20With%20a%20Pawn/images/image-20260914083058-2.png" style="width: 300px; height: 300px;" />
<figcaption style="text-align: center;"><strong>车的移动方式</strong></figcaption>
</figure>

<figure style="display: inline-block; margin: 0 10px;"><img alt="Knight" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4143.Minimum%20Moves%20to%20Reach%20Target%20With%20a%20Pawn/images/image-20260914082957-1.png" style="width: 300px; height: 300px;" />
<figcaption style="text-align: center;"><strong>马的移动方式</strong></figcaption>
</figure>

<figure style="display: inline-block; margin: 0 10px;"><img alt="Bishop" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4143.Minimum%20Moves%20to%20Reach%20Target%20With%20a%20Pawn/images/image-20260914083155-3.png" style="width: 300px; height: 300px;" />
<figcaption style="text-align: center;"><strong>象的移动方式</strong></figcaption>
</figure>

<figure style="display: inline-block; margin: 0 10px;"><img alt="Queen" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4143.Minimum%20Moves%20to%20Reach%20Target%20With%20a%20Pawn/images/image-20260914083229-5.png" style="width: 300px; height: 300px;" />
<figcaption style="text-align: center;"><strong>后的移动方式</strong></figcaption>
</figure>

<p>返回到达 <code>target</code> 单元格所需的&nbsp;<strong>最少&nbsp;</strong>移动步数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">start = [2,1], target = [6,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于 <code>startRow = 2</code>，兵在第一步可以向前移动两行。</li>
	<li>兵需要 5 步到达第 8 行：<code>[2, 1] -&gt; [4, 1] -&gt; [5, 1] -&gt; [6, 1] -&gt; [7, 1] -&gt; [8, 1]</code>。</li>
	<li>最优选择是将兵升变为马。</li>
	<li>然后马可以用 1 步从 <code>[8, 1]</code> 移动到 <code>[6, 2]</code>。</li>
	<li>因此，答案为 6。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">start = [7,4], target = [2,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>兵从第 7 行开始，因此需要 1 步到达第 8 行。</li>
	<li>最优选择是将兵升变为后。</li>
	<li>后可以用 2 步从 <code>[8, 4]</code> 到达 <code>[2, 8]</code>：<code>[8, 4] -&gt; [8, 8] -&gt; [2, 8]</code>。</li>
	<li>因此，答案为 3。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">start = [8,5], target = [6,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于兵已经在第 8 行，它可以不消耗步数直接升变。</li>
	<li>最优选择是将兵升变为象。</li>
	<li>象可以用 1 步从 <code>[8, 5]</code> 移动到 <code>[6, 3]</code>。</li>
	<li>因此，答案为 1。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">start = [3,4], target = [6,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于目标在同一列且位于兵的前方，因此不需要升变。</li>
	<li>兵可以直接用 3 步从第 3 行移动到第 6 行。</li>
	<li>因此，答案为 3。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>start = [startRow, startCol]</code></li>
	<li><code>target = [targetRow, targetCol]</code></li>
	<li><code>2 &lt;= startRow &lt;= 8</code></li>
	<li><code>1 &lt;= startCol, targetRow, targetCol &lt;= 8</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：分类讨论

<!-- thinking:start -->

> **思考**
>
> 棋盘固定为 $8\times 8$，兵又只能沿当前列向前走。把车、象、后放进搜索没有必要，空棋盘上它们的步数已经由行列和对角线决定。
>
> 不升变时，目标必须与起点同列，而且行号更大。起点在第 $2$ 行时第一步可以走 $1$ 行或 $2$ 行，其余起点每步只能走 $1$ 行。
>
> 升变只发生在 $(8,sc)$。走到这一格的步数只看起点行号：第 $8$ 行为 $0$，第 $2$ 行为 $5$，其余为 $8-sr$。
>
> 升变后车、象、后用上面的闭式，马从 $(8,sc)$ 做广度优先搜索。不升变和升变两条路取较小值。

<!-- thinking:end -->

起点与目标相同时答案为 $0$。

不升变只在 $sc=tc$ 且 $tr>sr$ 时可行。 $sr=2$ 且目标在第 $3$ 行时走 $1$ 步，同为第 $2$ 行起点的其余目标走 $tr-3$ 步，第一步走两行。其他起点走 $tr-sr$ 步。

升变时兵沿第 $sc$ 列走到第 $8$ 行。 $sr=8$ 时步数为 $0$， $sr=2$ 时为 $5$，其余为 $8-sr$。目标若就是 $(8,sc)$，升变后不再移动。否则在四种棋子里取最少步数：

- 车在同行或同列时为 $1$，否则为 $2$。
- 象只走同色格。 $8+sc$ 与 $tr+tc$ 奇偶不同时走不到；同色且在同一对角线上为 $1$，否则为 $2$。
- 后能一步走到车或象的位置时为 $1$，否则为 $2$。
- 马从 $(8,sc)$ 出发，按八个方向做广度优先搜索。

两条路线取最小值。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。棋盘大小固定为 $8$。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def minMoves(self, start: list[int], target: list[int]) -> int:
        def knight(r1: int, c1: int, r2: int, c2: int) -> int:
            dx = (1, 1, 2, 2, -1, -1, -2, -2)
            dy = (2, -2, 1, -1, 2, -2, 1, -1)
            dist = [[-1] * 9 for _ in range(9)]
            dist[r1][c1] = 0
            q = deque([(r1, c1)])
            while q:
                r, c = q.popleft()
                for k in range(8):
                    nr, nc = r + dx[k], c + dy[k]
                    if 1 <= nr <= 8 and 1 <= nc <= 8 and dist[nr][nc] < 0:
                        dist[nr][nc] = dist[r][c] + 1
                        if nr == r2 and nc == c2:
                            return dist[nr][nc]
                        q.append((nr, nc))
            return inf

        sr, sc = start
        tr, tc = target
        if sr == tr and sc == tc:
            return 0
        ans = inf
        if sc == tc and tr > sr:
            if sr == 2:
                ans = 1 if tr == 3 else tr - 3
            else:
                ans = tr - sr
        pawn = 0 if sr == 8 else (5 if sr == 2 else 8 - sr)
        if tr == 8 and tc == sc:
            return min(ans, pawn)
        rook = 1 if tr == 8 or tc == sc else 2
        if (8 + sc) % 2 != (tr + tc) % 2:
            bishop = inf
        else:
            bishop = 1 if abs(8 - tr) == abs(sc - tc) else 2
        queen = 1 if tr == 8 or tc == sc or abs(8 - tr) == abs(sc - tc) else 2
        piece = min(rook, bishop, queen, knight(8, sc, tr, tc))
        return min(ans, pawn + piece)
```

#### Java

```java
class Solution {
    public int minMoves(int[] start, int[] target) {
        int sr = start[0], sc = start[1];
        int tr = target[0], tc = target[1];
        if (sr == tr && sc == tc) {
            return 0;
        }
        int ans = Integer.MAX_VALUE;
        if (sc == tc && tr > sr) {
            if (sr == 2) {
                ans = tr == 3 ? 1 : tr - 3;
            } else {
                ans = tr - sr;
            }
        }
        int pawn = sr == 8 ? 0 : (sr == 2 ? 5 : 8 - sr);
        if (tr == 8 && tc == sc) {
            return Math.min(ans, pawn);
        }
        int rook = tr == 8 || tc == sc ? 1 : 2;
        int bishop = Integer.MAX_VALUE;
        if (((8 + sc) & 1) == ((tr + tc) & 1)) {
            bishop = Math.abs(8 - tr) == Math.abs(sc - tc) ? 1 : 2;
        }
        int queen = tr == 8 || tc == sc || Math.abs(8 - tr) == Math.abs(sc - tc) ? 1 : 2;
        int piece = Math.min(Math.min(rook, bishop), Math.min(queen, knight(8, sc, tr, tc)));
        return Math.min(ans, pawn + piece);
    }

    private int knight(int r1, int c1, int r2, int c2) {
        int[] dx = {1, 1, 2, 2, -1, -1, -2, -2};
        int[] dy = {2, -2, 1, -1, 2, -2, 1, -1};
        int[][] dist = new int[9][9];
        for (int i = 1; i <= 8; ++i) {
            for (int j = 1; j <= 8; ++j) {
                dist[i][j] = -1;
            }
        }
        dist[r1][c1] = 0;
        Deque<int[]> q = new ArrayDeque<>();
        q.offer(new int[] {r1, c1});
        while (!q.isEmpty()) {
            int[] p = q.poll();
            int r = p[0], c = p[1];
            for (int k = 0; k < 8; ++k) {
                int nr = r + dx[k], nc = c + dy[k];
                if (nr >= 1 && nr <= 8 && nc >= 1 && nc <= 8 && dist[nr][nc] < 0) {
                    dist[nr][nc] = dist[r][c] + 1;
                    if (nr == r2 && nc == c2) {
                        return dist[nr][nc];
                    }
                    q.offer(new int[] {nr, nc});
                }
            }
        }
        return Integer.MAX_VALUE;
    }
}
```

#### C++

```cpp
class Solution {
public:
    int minMoves(vector<int>& start, vector<int>& target) {
        int sr = start[0], sc = start[1];
        int tr = target[0], tc = target[1];
        if (sr == tr && sc == tc) return 0;
        int ans = INT_MAX;
        if (sc == tc && tr > sr) {
            if (sr == 2)
                ans = tr == 3 ? 1 : tr - 3;
            else
                ans = tr - sr;
        }
        int pawn = sr == 8 ? 0 : (sr == 2 ? 5 : 8 - sr);
        if (tr == 8 && tc == sc) return min(ans, pawn);
        int rook = tr == 8 || tc == sc ? 1 : 2;
        int bishop = INT_MAX;
        if (((8 + sc) & 1) == ((tr + tc) & 1)) bishop = abs(8 - tr) == abs(sc - tc) ? 1 : 2;
        int queen = tr == 8 || tc == sc || abs(8 - tr) == abs(sc - tc) ? 1 : 2;
        int piece = min(min(rook, bishop), min(queen, knight(8, sc, tr, tc)));
        return min(ans, pawn + piece);
    }

private:
    int knight(int r1, int c1, int r2, int c2) {
        int dx[8] = {1, 1, 2, 2, -1, -1, -2, -2};
        int dy[8] = {2, -2, 1, -1, 2, -2, 1, -1};
        int dist[9][9];
        for (int i = 1; i <= 8; ++i) {
            for (int j = 1; j <= 8; ++j) dist[i][j] = -1;
        }
        dist[r1][c1] = 0;
        queue<pair<int, int>> q;
        q.emplace(r1, c1);
        while (!q.empty()) {
            auto [r, c] = q.front();
            q.pop();
            for (int k = 0; k < 8; ++k) {
                int nr = r + dx[k], nc = c + dy[k];
                if (nr >= 1 && nr <= 8 && nc >= 1 && nc <= 8 && dist[nr][nc] < 0) {
                    dist[nr][nc] = dist[r][c] + 1;
                    if (nr == r2 && nc == c2) return dist[nr][nc];
                    q.emplace(nr, nc);
                }
            }
        }
        return INT_MAX;
    }
};
```

#### Go

```go
func minMoves(start []int, target []int) int {
	sr, sc := start[0], start[1]
	tr, tc := target[0], target[1]
	if sr == tr && sc == tc {
		return 0
	}
	ans := int(1e9)
	if sc == tc && tr > sr {
		if sr == 2 {
			if tr == 3 {
				ans = 1
			} else {
				ans = tr - 3
			}
		} else {
			ans = tr - sr
		}
	}
	pawn := 8 - sr
	if sr == 8 {
		pawn = 0
	} else if sr == 2 {
		pawn = 5
	}
	if tr == 8 && tc == sc {
		return min(ans, pawn)
	}
	rook := 2
	if tr == 8 || tc == sc {
		rook = 1
	}
	bishop := int(1e9)
	if (8 + sc) % 2 == (tr + tc) % 2 {
		if abs(8-tr) == abs(sc-tc) {
			bishop = 1
		} else {
			bishop = 2
		}
	}
	queen := 2
	if tr == 8 || tc == sc || abs(8-tr) == abs(sc-tc) {
		queen = 1
	}
	piece := min(min(rook, bishop), min(queen, knight(8, sc, tr, tc)))
	return min(ans, pawn+piece)
}

func knight(r1, c1, r2, c2 int) int {
	dx := []int{1, 1, 2, 2, -1, -1, -2, -2}
	dy := []int{2, -2, 1, -1, 2, -2, 1, -1}
	dist := [9][9]int{}
	for i := 1; i <= 8; i++ {
		for j := 1; j <= 8; j++ {
			dist[i][j] = -1
		}
	}
	dist[r1][c1] = 0
	q := [][2]int{{r1, c1}}
	for len(q) > 0 {
		r, c := q[0][0], q[0][1]
		q = q[1:]
		for k := 0; k < 8; k++ {
			nr, nc := r + dx[k], c + dy[k]
			if nr >= 1 && nr <= 8 && nc >= 1 && nc <= 8 && dist[nr][nc] < 0 {
				dist[nr][nc] = dist[r][c] + 1
				if nr == r2 && nc == c2 {
					return dist[nr][nc]
				}
				q = append(q, [2]int{nr, nc})
			}
		}
	}
	return int(1e9)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

#### TypeScript

```ts
function minMoves(start: number[], target: number[]): number {
    const knight = (r1: number, c1: number, r2: number, c2: number): number => {
        const dx = [1, 1, 2, 2, -1, -1, -2, -2];
        const dy = [2, -2, 1, -1, 2, -2, 1, -1];
        const dist: number[][] = Array.from({ length: 9 }, () => Array(9).fill(-1));
        dist[r1][c1] = 0;
        const q: number[][] = [[r1, c1]];
        while (q.length) {
            const [r, c] = q.shift()!;
            for (let k = 0; k < 8; ++k) {
                const nr = r + dx[k];
                const nc = c + dy[k];
                if (nr >= 1 && nr <= 8 && nc >= 1 && nc <= 8 && dist[nr][nc] < 0) {
                    dist[nr][nc] = dist[r][c] + 1;
                    if (nr === r2 && nc === c2) {
                        return dist[nr][nc];
                    }
                    q.push([nr, nc]);
                }
            }
        }
        return Infinity;
    };

    const sr = start[0];
    const sc = start[1];
    const tr = target[0];
    const tc = target[1];
    if (sr === tr && sc === tc) {
        return 0;
    }
    let ans = Infinity;
    if (sc === tc && tr > sr) {
        if (sr === 2) {
            ans = tr === 3 ? 1 : tr - 3;
        } else {
            ans = tr - sr;
        }
    }
    const pawn = sr === 8 ? 0 : sr === 2 ? 5 : 8 - sr;
    if (tr === 8 && tc === sc) {
        return Math.min(ans, pawn);
    }
    const rook = tr === 8 || tc === sc ? 1 : 2;
    let bishop = Infinity;
    if ((8 + sc) % 2 === (tr + tc) % 2) {
        bishop = Math.abs(8 - tr) === Math.abs(sc - tc) ? 1 : 2;
    }
    const queen = tr === 8 || tc === sc || Math.abs(8 - tr) === Math.abs(sc - tc) ? 1 : 2;
    const piece = Math.min(rook, bishop, queen, knight(8, sc, tr, tc));
    return Math.min(ans, pawn + piece);
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
