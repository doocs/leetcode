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
> The board is only $8\times 8$, and the pawn moves forward in its own column. When the target shares that column and is not below the start, the row gap is the answer. A pawn that starts on row $2$ and must advance at least $2$ rows saves one move with a two-row first step.
>
> Every other target requires promotion. The pawn promotes on $(8,sc)$, which costs $8-sr$ moves, or one less when it starts on row $2$.
>
> On an empty board a rook reaches any square in at most $2$ moves: one move onto the target row, then one move onto the target column. A queen can copy that route, so it also needs at most $2$ moves. A knight is shorter only when a single $(1,2)$ leap lands on the target.
>
> After promotion, the same row, the same column, one diagonal, or one knight leap adds $1$. Every other square adds $2$. Walking straight up the column is never longer than promoting and coming back, so that case returns immediately.

<!-- thinking:end -->

The direct route applies when $sc=tc$ and $tr\ge sr$. Let $d=tr-sr$. If $sr=2$ and $d\ge 2$, the first move covers two rows and the result is $d-1$. Otherwise the result is $d$. The same cell gives $d=0$.

Otherwise the pawn walks up column $sc$ to row $8$. That takes $8-sr$ moves, minus $1$ when $sr=2$. Let $dr=|8-tr|$ and $dc=|sc-tc|$.

$dr=dc=0$ means the promotion square is the target, so the pawn moves are the whole answer. $dr=0$ or $dc=0$ is the same row or column, $dr=dc$ is one diagonal, and $(dr,dc)$ equal to $(1,2)$ or $(2,1)$ is one knight move. Each of these adds $1$. Any other square is reached by moving to $(tr,sc)$ and then to $(tr,tc)$, which adds $2$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def minMoves(self, start: list[int], target: list[int]) -> int:
        sr, sc = start
        tr, tc = target
        if sc == tc and tr >= sr:
            d = tr - sr
            return d - (sr == 2 and d >= 2)
        moves = 8 - sr
        if sr == 2:
            moves -= 1
        dr, dc = abs(8 - tr), abs(sc - tc)
        if dr == 0 and dc == 0:
            return moves
        if dr == 0 or dc == 0 or dr == dc or (dr, dc) in ((1, 2), (2, 1)):
            return moves + 1
        return moves + 2
```

#### Java

```java
class Solution {
    public int minMoves(int[] start, int[] target) {
        int sr = start[0], sc = start[1];
        int tr = target[0], tc = target[1];
        if (sc == tc && tr >= sr) {
            int d = tr - sr;
            return d - (sr == 2 && d >= 2 ? 1 : 0);
        }
        int moves = 8 - sr;
        if (sr == 2) {
            --moves;
        }
        int dr = Math.abs(8 - tr), dc = Math.abs(sc - tc);
        if (dr == 0 && dc == 0) {
            return moves;
        }
        if (dr == 0 || dc == 0 || dr == dc || (dr == 1 && dc == 2) || (dr == 2 && dc == 1)) {
            return moves + 1;
        }
        return moves + 2;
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
        if (sc == tc && tr >= sr) {
            int d = tr - sr;
            return d - (sr == 2 && d >= 2);
        }
        int moves = 8 - sr;
        if (sr == 2) --moves;
        int dr = abs(8 - tr), dc = abs(sc - tc);
        if (dr == 0 && dc == 0) return moves;
        if (dr == 0 || dc == 0 || dr == dc || (dr == 1 && dc == 2) || (dr == 2 && dc == 1)) return moves + 1;
        return moves + 2;
    }
};
```

#### Go

```go
func minMoves(start []int, target []int) int {
	sr, sc := start[0], start[1]
	tr, tc := target[0], target[1]
	if sc == tc && tr >= sr {
		d := tr - sr
		if sr == 2 && d >= 2 {
			d--
		}
		return d
	}
	moves := 8 - sr
	if sr == 2 {
		moves--
	}
	dr, dc := abs(8-tr), abs(sc-tc)
	if dr == 0 && dc == 0 {
		return moves
	}
	if dr == 0 || dc == 0 || dr == dc || dr == 1 && dc == 2 || dr == 2 && dc == 1 {
		return moves + 1
	}
	return moves + 2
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
    const sr = start[0];
    const sc = start[1];
    const tr = target[0];
    const tc = target[1];
    if (sc === tc && tr >= sr) {
        const d = tr - sr;
        return d - (sr === 2 && d >= 2 ? 1 : 0);
    }
    let moves = 8 - sr;
    if (sr === 2) {
        --moves;
    }
    const dr = Math.abs(8 - tr);
    const dc = Math.abs(sc - tc);
    if (dr === 0 && dc === 0) {
        return moves;
    }
    if (dr === 0 || dc === 0 || dr === dc || (dr === 1 && dc === 2) || (dr === 2 && dc === 1)) {
        return moves + 1;
    }
    return moves + 2;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
