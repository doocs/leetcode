impl Solution {
    pub fn max_profit(n: i32, edges: Vec<Vec<i32>>, score: Vec<i32>) -> i32 {
        let n = n as usize;
        let mut pre = vec![0usize; n];
        for e in &edges {
            pre[e[1] as usize] |= 1 << e[0];
        }
        let full = (1usize << n) - 1;
        let mut f = vec![-1i32; 1 << n];
        f[0] = 0;
        for mask in 0..=full {
            let cur = f[mask];
            if cur == -1 {
                continue;
            }
            let pos = mask.count_ones() as i32 + 1;
            let mut rem = full ^ mask;
            while rem != 0 {
                let i = rem.trailing_zeros() as usize;
                rem &= rem - 1;
                if mask & pre[i] == pre[i] {
                    let next = mask | (1 << i);
                    f[next] = f[next].max(cur + score[i] * pos);
                }
            }
        }
        f[full]
    }
}
