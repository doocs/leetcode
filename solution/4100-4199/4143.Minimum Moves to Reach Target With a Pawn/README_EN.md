---
comments: true
difficulty: Hard
---

<!-- problem:start -->

# [4143. Minimum Moves to Reach Target With a Pawn 🔒](https://leetcode.com/problems/minimum-moves-to-reach-target-with-a-pawn)

[中文文档](/solution/4100-4199/4143.Minimum%20Moves%20to%20Reach%20Target%20With%20a%20Pawn/README.md)

## Description

<!-- description:start -->

<p>You are given two integer arrays <code>start</code> and <code>target</code>, where <code>start = [startRow, startCol]</code> represents the pawn&#39;s starting position, and <code>target = [targetRow, targetCol]</code> represents the target cell on an 8 &times; 8 chessboard.</p>

<p>Rows are numbered from 1 to 8 from bottom to top, and columns are numbered from 1 to 8 from left to right.</p>

<p>The board contains no other pieces.</p>

<p>The pawn starts at <code>(startRow, startCol)</code> and must reach <code>(targetRow, targetCol)</code> using the following rules:</p>

<ul>
	<li>The pawn can only move <strong>forward</strong>, meaning its row number increases.</li>
	<li>The pawn moves forward in the same column. On its first move, if <code>startRow == 2</code>, it can move forward by <strong>one or two</strong> rows; otherwise, it moves forward by <strong>exactly</strong> one row.</li>
	<li>A pawn cannot move <strong>diagonally</strong>.</li>
	<li>When the pawn reaches the 8th row, it is immediately promoted to one of a Rook, Knight, Bishop, or Queen of the player&#39;s choice.</li>
</ul>

<p>The <strong>promoted pieces</strong> move in the following ways:</p>

<figure style="display: inline-block; margin: 0 10px;"><img alt="Rook" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4143.Minimum%20Moves%20to%20Reach%20Target%20With%20a%20Pawn/images/image-20260914083058-2.png" style="width: 300px; height: 300px;" />
<figcaption style="text-align: center;"><strong>Rook moves</strong></figcaption>
</figure>

<figure style="display: inline-block; margin: 0 10px;"><img alt="Knight" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4143.Minimum%20Moves%20to%20Reach%20Target%20With%20a%20Pawn/images/image-20260914082957-1.png" style="width: 300px; height: 300px;" />
<figcaption style="text-align: center;"><strong>Knight moves</strong></figcaption>
</figure>

<figure style="display: inline-block; margin: 0 10px;"><img alt="Bishop" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4143.Minimum%20Moves%20to%20Reach%20Target%20With%20a%20Pawn/images/image-20260914083155-3.png" style="width: 300px; height: 300px;" />
<figcaption style="text-align: center;"><strong>Bishop moves</strong></figcaption>
</figure>

<figure style="display: inline-block; margin: 0 10px;"><img alt="Queen" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4143.Minimum%20Moves%20to%20Reach%20Target%20With%20a%20Pawn/images/image-20260914083229-5.png" style="width: 300px; height: 300px;" />
<figcaption style="text-align: center;"><strong>Queen moves</strong></figcaption>
</figure>

<p>Return the <strong>minimum</strong> number of moves to reach the <code>target</code> cell.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">start = [2,1], target = [6,2]</span></p>

<p><strong>Output:</strong> <span class="example-io">6</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Since <code>startRow = 2</code>, the pawn can move forward by two rows on its first move.</li>
	<li>It takes 5 pawn moves to reach row 8: <code>[2, 1] -&gt; [4, 1] -&gt; [5, 1] -&gt; [6, 1] -&gt; [7, 1] -&gt; [8, 1]</code>.</li>
	<li>The optimal choice is to promote the pawn to a Knight.</li>
	<li>The Knight can then move from <code>[8, 1]</code> to <code>[6, 2]</code> in 1 move.</li>
	<li>Thus, the answer is 6.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">start = [7,4], target = [2,8]</span></p>

<p><strong>Output:</strong> <span class="example-io">3</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The pawn starts at row 7, so it needs 1 move to reach row 8.</li>
	<li>The optimal choice is to promote the pawn to a Queen.</li>
	<li>The Queen can reach <code>[2, 8]</code> from <code>[8, 4]</code> in 2 moves: <code>[8, 4] -&gt; [8, 8] -&gt; [2, 8]</code>.</li>
	<li>Thus, the answer is 3.</li>
</ul>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">start = [8,5], target = [6,3]</span></p>

<p><strong>Output:</strong> <span class="example-io">1</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Since the pawn is already on row 8, it can be promoted without using a move.</li>
	<li>The optimal choice is to promote the pawn to a Bishop.</li>
	<li>The Bishop can move from <code>[8, 5]</code> to <code>[6, 3]</code> in 1 move.</li>
	<li>Thus, the answer is 1.</li>
</ul>
</div>

<p><strong class="example">Example 4:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">start = [3,4], target = [6,4]</span></p>

<p><strong>Output:</strong> <span class="example-io">3</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Since the target is in the same column and ahead of the pawn, no promotion is needed.</li>
	<li>The pawn can move directly from row 3 to row 6 in 3 moves.</li>
	<li>Thus, the answer is 3.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>start = [startRow, startCol]</code></li>
	<li><code>target = [targetRow, targetCol]</code></li>
	<li><code>2 &lt;= startRow &lt;= 8</code></li>
	<li><code>1 &lt;= startCol, targetRow, targetCol &lt;= 8</code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Case Analysis

<!-- thinking:start -->

> **Thinking**
>
> The board is a fixed $8\times 8$, and the pawn moves only forward in its column. Searching the rook, bishop, and queen adds nothing: on an empty board their distances are decided by rows, columns, and diagonals.
>
> Without promotion, the target must share the pawn's column and sit on a higher row. A pawn that starts on row $2$ may advance one or two rows on its first move. Every other pawn advances one row at a time.
>
> Promotion always happens on $(8,sc)$. The pawn moves to that square depend only on the starting row: $0$ on row $8$, $5$ on row $2$, and $8-sr$ otherwise.
>
> After promotion, the rook, bishop, and queen use those closed forms, and the knight is a breadth-first search from $(8,sc)$. The answer is the smaller of the direct route and the promotion route.

<!-- thinking:end -->

The answer is $0$ when the start and the target are the same cell.

A pawn that never promotes can reach the target only when $sc=tc$ and $tr>sr$. If $sr=2$ and the target is on row $3$, that takes $1$ move. Any other target from row $2$ takes $tr-3$ moves, using a two-row first step. From every other row the distance is $tr-sr$.

Promotion walks the pawn up column $sc$ to row $8$. That costs $0$ when $sr=8$, $5$ when $sr=2$, and $8-sr$ otherwise. If the target is $(8,sc)$, the piece does not move after promotion. Otherwise the four pieces are compared:

- A rook takes $1$ move on the same row or column, and $2$ otherwise.
- A bishop stays on one color. It cannot reach a square when $8+sc$ and $tr+tc$ have different parity. On the same color it takes $1$ move on one diagonal and $2$ otherwise.
- A queen takes $1$ move when a rook or a bishop could, and $2$ otherwise.
- A knight searches the eight knight moves from $(8,sc)$.

The answer is the minimum of the two routes.

The time complexity is $O(1)$, and the space complexity is $O(1)$. The board size is fixed at $8$.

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
