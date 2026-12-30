impl Solution {
    pub fn max_profit(n: i32, edges: Vec<Vec<i32>>, score: Vec<i32>) -> i32 {
        let n = n as usize;
        if edges.is_empty() {
            let mut score = score;
            score.sort();
            return score
                .iter()
                .enumerate()
                .map(|(i, &s)| s * (i as i32 + 1))
                .sum();
        }

        let mut req = vec![0u32; n];
        for e in &edges {
            req[e[1] as usize] |= 1 << e[0];
        }
        for k in 0..n {
            for i in 0..n {
                if (req[i] >> k) & 1 == 1 {
                    req[i] |= req[k];
                }
            }
        }

        let mut groups = vec![0u32; n];
        for i in 0..n {
            groups[req[i].count_ones() as usize] |= 1 << i;
        }

        let mut weight = vec![0i32; n];
        let mut deps = vec![0u32; n];
        let mut bit = vec![0u32; n];

        let mut rank = 0;
        for count in 0..n {
            let mut x = groups[count];
            while x != 0 {
                let i = x.trailing_zeros() as usize;
                x &= x - 1;
                bit[i] = 1 << rank;
                weight[rank] = score[i];
                let mut y = req[i];
                while y != 0 {
                    let j = y.trailing_zeros() as usize;
                    y &= y - 1;
                    deps[rank] |= bit[j];
                }
                rank += 1;
            }
        }

        let mut dp = vec![0i32; 1 << n];
        let mut required = [0u32; 33];
        let all = (1u32 << n) - 1;

        let mut visited = 0u32;
        let mut last = 0u32;
        while visited != all {
            let i = visited.trailing_ones() as usize;
            let higher = last & (visited + 1);
            let idx = if higher == 0 {
                32
            } else {
                higher.trailing_zeros() as usize
            };
            required[i] = deps[i] | required[idx];
            last = higher | (1 << i);
            visited = last | required[i];

            let mut best = 0;
            let pos = visited.count_ones() as i32;
            let mut x = last;
            while x != 0 {
                let j = x.trailing_zeros() as usize;
                x &= x - 1;
                let previous = visited ^ (1 << j);
                best = best.max(dp[previous as usize] + weight[j] * pos);
            }
            dp[visited as usize] = best;
        }

        dp[all as usize]
    }
}
