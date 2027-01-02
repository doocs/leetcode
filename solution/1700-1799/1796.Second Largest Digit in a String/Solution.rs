impl Solution {
    pub fn second_highest(s: String) -> i32 {
        let mut a = -1;
        let mut b = -1;
        for c in s.as_bytes() {
            if char::is_digit(*c as char, 10) {
                let v = (c - b'0') as i32;
                if v > a {
                    b = a;
                    a = v;
                } else if v > b && v < a {
                    b = v;
                }
            }
        }
        b
    }
}
