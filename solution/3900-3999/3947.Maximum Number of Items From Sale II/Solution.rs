impl Solution {
    pub fn maximum_sale_items(items: Vec<Vec<i32>>, budget: i32) -> i32 {
        let n = items.len();
        let mut freq = vec![0i64; n + 1];
        let mut min_price = i64::MAX;
        for item in &items {
            let factor = item[0] as usize;
            let price = item[1] as i64;
            freq[factor] += 1;
            min_price = min_price.min(price);
        }

        let mut div_count = vec![0i64; n + 1];
        for f in 1..=n {
            if freq[f] == 0 {
                continue;
            }
            for m in (f..=n).step_by(f) {
                div_count[f] += freq[m];
            }
        }

        let mut sorted_items: Vec<(i64, i64)> = items
            .iter()
            .map(|item| (item[1] as i64, div_count[item[0] as usize] - 1))
            .collect();
        sorted_items.sort_unstable();

        let mut ans = 0i64;
        let mut rem = budget as i64;
        let limit = 2 * min_price;
        for (price, gain) in sorted_items {
            if price >= limit {
                break;
            }
            if gain <= 0 {
                continue;
            }
            let can_buy = gain.min(rem / price);
            ans += can_buy * 2;
            rem -= can_buy * price;
            if can_buy < gain {
                break;
            }
        }
        ans += rem / min_price;
        ans as i32
    }
}
