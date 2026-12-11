impl Solution {
    pub fn lex_greater_permutation(s: String, target: String) -> String {
        let n = s.len();
        let s_bytes = s.as_bytes();
        let target_bytes = target.as_bytes();

        let mut cnt = [0usize; 26];
        for &b in s_bytes {
            cnt[(b - b'a') as usize] += 1;
        }

        let mut p = 0;
        while p < n && cnt[(target_bytes[p] - b'a') as usize] > 0 {
            cnt[(target_bytes[p] - b'a') as usize] -= 1;
            p += 1;
        }

        for i in (0..=p).rev() {
            if i < n {
                let t = (target_bytes[i] - b'a') as usize;
                if let Some(pick) = (t + 1..26).find(|&c| cnt[c] > 0) {
                    let mut ans = vec![0u8; n];
                    ans[..i].copy_from_slice(&target_bytes[..i]);
                    ans[i] = b'a' + pick as u8;
                    cnt[pick] -= 1;

                    let mut idx = i + 1;
                    for c in 0..26 {
                        for _ in 0..cnt[c] {
                            ans[idx] = b'a' + c as u8;
                            idx += 1;
                        }
                    }
                    return String::from_utf8(ans).unwrap();
                }
            }
            if i > 0 {
                cnt[(target_bytes[i - 1] - b'a') as usize] += 1;
            }
        }

        String::new()
    }
}
