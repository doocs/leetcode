---
comments: true
difficulty: Medium
rating: 1958
source: Weekly Contest 472 Q3
tags:
    - Greedy
    - Hash Table
    - String
    - Counting
    - Enumeration
---

<!-- problem:start -->

# [3720. Lexicographically Smallest Permutation Greater Than Target](https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target)

[中文文档](/solution/3700-3799/3720.Lexicographically%20Smallest%20Permutation%20Greater%20Than%20Target/README.md)

## Description

<!-- description:start -->

<p>You are given two strings <code>s</code> and <code>target</code>, both having length <code>n</code>, consisting of lowercase English letters.</p>

<p>Return the <strong>lexicographically smallest <span data-keyword="permutation-string">permutation</span></strong> of <code>s</code> that is <strong>strictly</strong> greater than <code>target</code>. If no permutation of <code>s</code> is lexicographically strictly greater than <code>target</code>, return an empty string.</p>

<p>A string <code>a</code> is <strong>lexicographically strictly greater </strong>than a string <code>b</code> (of the same length) if in the first position where <code>a</code> and <code>b</code> differ, string <code>a</code> has a letter that appears later in the alphabet than the corresponding letter in <code>b</code>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;abc&quot;, target = &quot;bba&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">&quot;bca&quot;</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The permutations of <code>s</code> (in lexicographical order) are <code>&quot;abc&quot;</code>, <code>&quot;acb&quot;</code>, <code>&quot;bac&quot;</code>, <code>&quot;bca&quot;</code>, <code>&quot;cab&quot;</code>, and <code>&quot;cba&quot;</code>.</li>
	<li>The lexicographically smallest permutation that is strictly greater than <code>target</code> is <code>&quot;bca&quot;</code>.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;leet&quot;, target = &quot;code&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">&quot;eelt&quot;</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The permutations of <code>s</code> (in lexicographical order) are <code>&quot;eelt&quot;</code>, <code>&quot;eetl&quot;</code>, <code>&quot;elet&quot;</code>, <code>&quot;elte&quot;</code>, <code>&quot;etel&quot;</code>, <code>&quot;etle&quot;</code>, <code>&quot;leet&quot;</code>, <code>&quot;lete&quot;</code>, <code>&quot;ltee&quot;</code>, <code>&quot;teel&quot;</code>, <code>&quot;tele&quot;</code>, and <code>&quot;tlee&quot;</code>.</li>
	<li>The lexicographically smallest permutation that is strictly greater than <code>target</code> is <code>&quot;eelt&quot;</code>.</li>
</ul>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;baba&quot;, target = &quot;bbaa&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">&quot;&quot;</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The permutations of <code>s</code> (in lexicographical order) are <code>&quot;aabb&quot;</code>, <code>&quot;abab&quot;</code>, <code>&quot;abba&quot;</code>, <code>&quot;baab&quot;</code>, <code>&quot;baba&quot;</code>, and <code>&quot;bbaa&quot;</code>.</li>
	<li>None of them is lexicographically strictly greater than <code>target</code>. Therefore, the answer is <code>&quot;&quot;</code>.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= s.length == target.length &lt;= 300</code></li>
	<li><code>s</code> and <code>target</code> consist of only lowercase English letters.</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Greedy + Backtracking

<!-- thinking:start -->

> **Thinking**
>
> A permutation strictly larger than $\textit{target}$ has the form “common prefix + a larger letter + the rest in sorted order”, and a longer prefix is lexicographically smaller. Match $\textit{target}$ as far as the letter counts allow, then walk back and at the first feasible position place the smallest remaining letter larger than $\textit{target}[i]$.

<!-- thinking:end -->

To be strictly greater than $\textit{target}$, the answer must look like this: it matches some prefix of $\textit{target}$ exactly, places a character greater than the corresponding character of $\textit{target}$ at the next position, and arranges the remaining characters in ascending order. The longer this common prefix is, the smaller the resulting permutation, so we want the common prefix to be as long as possible.

We first count the occurrences of every character of $s$ in $\textit{cnt}$, then match $\textit{target}$ from left to right as far as we can: as long as the current character is still available we take it and append it to the answer, stopping once some character runs out. This yields the longest common prefix.

Next we walk back from the end of that prefix, trying each position $i$ as the place where the answer diverges: we put the smallest still available character greater than $\textit{target}[i]$ at position $i$, and if that succeeds we append the remaining characters in ascending order and return. Otherwise we give $\textit{target}[i - 1]$ back to $\textit{cnt}$ and try an earlier position. Note that when $\textit{target}$ itself is a permutation of $s$, no character can be placed at position $n$, so we have to start backtracking from the last position because the answer must be strictly greater. If every position fails, no such permutation exists and we return an empty string.

The time complexity is $O(n|\Sigma|)$, and the space complexity is $O(n + |\Sigma|)$, where $n$ is the length of the string $s$, and $|\Sigma| = 26$ is the size of the character set.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def lexGreaterPermutation(self, s: str, target: str) -> str:
        cnt = Counter(s)
        n = len(target)
        ans = []
        for c in target:
            if cnt[c] == 0:
                break
            cnt[c] -= 1
            ans.append(c)
        for i in range(len(ans), -1, -1):
            if i < n:
                for c in ascii_lowercase:
                    if c > target[i] and cnt[c] > 0:
                        cnt[c] -= 1
                        rest = ''.join(x * cnt[x] for x in ascii_lowercase)
                        return ''.join(ans[:i]) + c + rest
            if i > 0:
                cnt[ans[i - 1]] += 1
        return ''
```

#### Java

```java
class Solution {
    public String lexGreaterPermutation(String s, String target) {
        int n = s.length();
        int[] cnt = new int[26];
        for (int i = 0; i < n; i++) {
            cnt[s.charAt(i) - 'a']++;
        }
        int p = 0;
        while (p < n && cnt[target.charAt(p) - 'a'] > 0) {
            cnt[target.charAt(p) - 'a']--;
            p++;
        }
        for (int i = p; i >= 0; i--) {
            if (i < n) {
                int t = target.charAt(i) - 'a';
                int pick = -1;
                for (int c = t + 1; c < 26; c++) {
                    if (cnt[c] > 0) {
                        pick = c;
                        break;
                    }
                }
                if (pick != -1) {
                    char[] ans = new char[n];
                    for (int j = 0; j < i; j++) {
                        ans[j] = target.charAt(j);
                    }
                    ans[i] = (char) ('a' + pick);
                    cnt[pick]--;
                    int idx = i + 1;
                    for (int c = 0; c < 26; c++) {
                        while (cnt[c]-- > 0) {
                            ans[idx++] = (char) ('a' + c);
                        }
                    }
                    return new String(ans);
                }
            }
            if (i > 0) {
                cnt[target.charAt(i - 1) - 'a']++;
            }
        }
        return "";
    }
}
```

#### C++

```cpp
class Solution {
public:
    string lexGreaterPermutation(string s, string target) {
        int n = s.size();
        int cnt[26] = {0};
        for (char ch : s) {
            cnt[ch - 'a']++;
        }
        int p = 0;
        while (p < n && cnt[target[p] - 'a'] > 0) {
            cnt[target[p] - 'a']--;
            p++;
        }
        for (int i = p; i >= 0; --i) {
            if (i < n) {
                int t = target[i] - 'a';
                int pick = -1;
                for (int c = t + 1; c < 26; ++c) {
                    if (cnt[c] > 0) {
                        pick = c;
                        break;
                    }
                }
                if (pick != -1) {
                    string ans(n, ' ');
                    for (int j = 0; j < i; ++j) {
                        ans[j] = target[j];
                    }
                    ans[i] = 'a' + pick;
                    cnt[pick]--;

                    int idx = i + 1;
                    for (int c = 0; c < 26; ++c) {
                        while (cnt[c]-- > 0) {
                            ans[idx++] = 'a' + c;
                        }
                    }
                    return ans;
                }
            }
            if (i > 0) {
                cnt[target[i - 1] - 'a']++;
            }
        }
        return "";
    }
};
```

#### C#

```cs
public class Solution {
    public string LexGreaterPermutation(string s, string target) {
        int n = s.Length;
        int[] cnt = new int[26];
        for (int i = 0; i < n; i++) {
            cnt[s[i] - 'a']++;
        }
        int p = 0;
        while (p < n && cnt[target[p] - 'a'] > 0) {
            cnt[target[p] - 'a']--;
            p++;
        }
        for (int i = p; i >= 0; i--) {
            if (i < n) {
                int t = target[i] - 'a';
                int pick = -1;
                for (int c = t + 1; c < 26; c++) {
                    if (cnt[c] > 0) {
                        pick = c;
                        break;
                    }
                }
                if (pick != -1) {
                    char[] ans = new char[n];
                    for (int j = 0; j < i; j++) {
                        ans[j] = target[j];
                    }
                    ans[i] = (char)('a' + pick);
                    cnt[pick]--;
                    int idx = i + 1;
                    for (int c = 0; c < 26; c++) {
                        while (cnt[c]-- > 0) {
                            ans[idx++] = (char)('a' + c);
                        }
                    }
                    return new string(ans);
                }
            }
            if (i > 0) {
                cnt[target[i - 1] - 'a']++;
            }
        }
        return "";
    }
}
```

#### Go

```go
func lexGreaterPermutation(s string, target string) string {
    n := len(s)
    cnt := [26]int{}
    for i := 0; i < n; i++ {
        cnt[s[i]-'a']++
    }
    p := 0
    for p < n && cnt[target[p]-'a'] > 0 {
        cnt[target[p]-'a']--
        p++
    }
    for i := p; i >= 0; i-- {
        if i < n {
            t := int(target[i] - 'a')
            pick := -1
            for c := t + 1; c < 26; c++ {
                if cnt[c] > 0 {
                    pick = c
                    break
                }
            }

            if pick != -1 {
                ans := make([]byte, n)
                copy(ans, target[:i])
                ans[i] = byte('a' + pick)
                cnt[pick]--

                idx := i + 1
                for c := 0; c < 26; c++ {
                    for cnt[c] > 0 {
                        ans[idx] = byte('a' + c)
                        idx++
                        cnt[c]--
                    }
                }
                return string(ans)
            }
        }
        if i > 0 {
            cnt[target[i-1]-'a']++
        }
    }
    return ""
}
```

#### Rust

```rust
impl Solution {
    pub fn lex_greater_permutation(s: String, target: String) -> String {
        let mut permutation = s.into_bytes();
        let target_bytes = target.as_bytes();
        let mut letter_counts = [0usize; 26];
        for &byte in &permutation {
            letter_counts[(byte - b'a') as usize] += 1;
        }
        let mut prefix_length = 0;
        while prefix_length < target_bytes.len() {
            let target_letter = (target_bytes[prefix_length] - b'a') as usize;
            if letter_counts[target_letter] == 0 {
                break;
            }
            permutation[prefix_length] = target_bytes[prefix_length];
            letter_counts[target_letter] -= 1;
            prefix_length += 1;
        }
        loop {
            if prefix_length < target_bytes.len() {
                let next_letter = (target_bytes[prefix_length] - b'a') as usize + 1;
                if let Some(replacement_letter) =
                    (next_letter..26).find(|&letter| letter_counts[letter] > 0)
                {
                    permutation[prefix_length] = b'a' + replacement_letter as u8;
                    letter_counts[replacement_letter] -= 1;
                    let mut write_index = prefix_length + 1;
                    for (letter, &count) in letter_counts.iter().enumerate() {
                        for _ in 0..count {
                            permutation[write_index] = b'a' + letter as u8;
                            write_index += 1;
                        }
                    }
                    return String::from_utf8(permutation).unwrap();
                }
            }
            if prefix_length == 0 {
                return String::new();
            }
            prefix_length -= 1;
            letter_counts[(target_bytes[prefix_length] - b'a') as usize] += 1;
        }
    }
}
```

#### JavaScript

```js
/**
 * @param {string} s
 * @param {string} target
 * @return {string}
 */
var lexGreaterPermutation = function (s, target) {
    const n = s.length;
    const cnt = new Int32Array(26);

    for (let i = 0; i < n; i++) {
        cnt[s.charCodeAt(i) - 97]++;
    }

    let p = 0;
    while (p < n) {
        const c = target.charCodeAt(p) - 97;
        if (cnt[c] === 0) break;
        cnt[c]--;
        p++;
    }
    for (let i = p; i >= 0; i--) {
        if (i < n) {
            const t = target.charCodeAt(i) - 97;
            let pick = -1;
            for (let c = t + 1; c < 26; c++) {
                if (cnt[c] > 0) {
                    pick = c;
                    break;
                }
            }
            if (pick !== -1) {
                const ans = new Uint8Array(n);
                for (let j = 0; j < i; j++) {
                    ans[j] = target.charCodeAt(j);
                }
                ans[i] = 97 + pick;
                cnt[pick]--;

                let idx = i + 1;
                for (let c = 0; c < 26; c++) {
                    const count = cnt[c];
                    const code = 97 + c;
                    for (let k = 0; k < count; k++) {
                        ans[idx++] = code;
                    }
                }
                return String.fromCharCode(...ans);
            }
        }
        if (i > 0) {
            cnt[target.charCodeAt(i - 1) - 97]++;
        }
    }

    return '';
};
```

#### TypeScript

```ts
function lexGreaterPermutation(s: string, target: string): string {
    const n = s.length;
    const cnt = new Int32Array(26);

    for (let i = 0; i < n; i++) {
        cnt[s.charCodeAt(i) - 97]++;
    }
    let p = 0;
    while (p < n) {
        const c = target.charCodeAt(p) - 97;
        if (cnt[c] === 0) break;
        cnt[c]--;
        p++;
    }
    for (let i = p; i >= 0; i--) {
        if (i < n) {
            const t = target.charCodeAt(i) - 97;
            let pick = -1;

            for (let c = t + 1; c < 26; c++) {
                if (cnt[c] > 0) {
                    pick = c;
                    break;
                }
            }
            if (pick !== -1) {
                const ans = new Uint8Array(n);
                for (let j = 0; j < i; j++) {
                    ans[j] = target.charCodeAt(j);
                }
                ans[i] = 97 + pick;
                cnt[pick]--;

                let idx = i + 1;
                for (let c = 0; c < 26; c++) {
                    const count = cnt[c];
                    const code = 97 + c;
                    for (let k = 0; k < count; k++) {
                        ans[idx++] = code;
                    }
                }
                return String.fromCharCode(...ans);
            }
        }
        if (i > 0) {
            cnt[target.charCodeAt(i - 1) - 97]++;
        }
    }
    return '';
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
