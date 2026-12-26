const MOD: i64 = 1_000_000_007;

impl Solution {
    pub fn num_of_ways(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut c = vec![vec![0i64; n]; n];
        c[0][0] = 1;
        for i in 1..n {
            c[i][0] = 1;
            for j in 1..=i {
                c[i][j] = (c[i - 1][j] + c[i - 1][j - 1]) % MOD;
            }
        }

        fn dfs(nums: &[i32], c: &[Vec<i64>]) -> i64 {
            if nums.len() < 2 {
                return 1;
            }
            let mut left = Vec::new();
            let mut right = Vec::new();
            for &x in &nums[1..] {
                if x < nums[0] {
                    left.push(x);
                } else {
                    right.push(x);
                }
            }
            let m = left.len();
            let n = right.len();
            let a = dfs(&left, c);
            let b = dfs(&right, c);
            c[m + n][m] * a % MOD * b % MOD
        }

        ((dfs(&nums, &c) - 1 + MOD) % MOD) as i32
    }
}
