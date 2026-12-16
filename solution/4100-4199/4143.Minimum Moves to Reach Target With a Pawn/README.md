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
> 棋盘只有 $8\times 8$，兵只能沿当前列向前。同列且目标不在起点下方时，行差就是步数；起点在第 $2$ 行并且至少要走 $2$ 行时，第一步可以走两行，所以减 $1$。
>
> 其余情况必须先升变。升变格固定是 $(8,sc)$，走到那里的步数是 $8-sr$，第 $2$ 行再减 $1$。
>
> 空棋盘上车走到任意格最多 $2$ 步，可以先到目标那一行，再进目标那一列。后包含车的走法，因此也最多 $2$ 步。马只有在一步正好是 $(1,2)$ 跳时才会比车和后少。
>
> 所以升变之后，同行、同列、同一对角线或一步马跳再加 $1$，否则再加 $2$。同列向前的直走不会比先到第 $8$ 行再回来更长，遇到就可以直接返回。

<!-- thinking:end -->

同列且 $tr\ge sr$ 时不升变。令 $d=tr-sr$。若 $sr=2$ 且 $d\ge 2$，第一步走两行，返回 $d-1$；否则返回 $d$。起点和目标重合时 $d=0$。

否则先沿第 $sc$ 列走到第 $8$ 行，步数为 $8-sr$。 $sr=2$ 时第一步可以走两行，步数减 $1$。令 $dr=|8-tr|$， $dc=|sc-tc|$。

$dr=dc=0$ 表示已经站在升变格上，答案就是这段步数。 $dr=0$ 或 $dc=0$ 是同行或同列， $dr=dc$ 是同一条对角线， $(dr,dc)$ 为 $(1,2)$ 或 $(2,1)$ 是马的一步，这些再加 $1$。其余格子可以先走到 $(tr,sc)$，再走到 $(tr,tc)$，再加 $2$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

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
