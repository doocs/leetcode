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
        int[] cnt = new int[26];
        int n = target.length();
        for (int i = 0; i < s.length(); ++i) {
            ++cnt[s.charAt(i) - 'a'];
        }
        StringBuilder ans = new StringBuilder();
        for (int i = 0; i < n; ++i) {
            char c = target.charAt(i);
            if (cnt[c - 'a'] == 0) {
                break;
            }
            --cnt[c - 'a'];
            ans.append(c);
        }
        for (int i = ans.length(); i >= 0; --i) {
            if (i < n) {
                for (int c = target.charAt(i) - 'a' + 1; c < 26; ++c) {
                    if (cnt[c] == 0) {
                        continue;
                    }
                    --cnt[c];
                    StringBuilder rest = new StringBuilder();
                    for (int x = 0; x < 26; ++x) {
                        while (cnt[x]-- > 0) {
                            rest.append((char) ('a' + x));
                        }
                    }
                    return ans.substring(0, i) + (char) ('a' + c) + rest;
                }
            }
            if (i > 0) {
                ++cnt[ans.charAt(i - 1) - 'a'];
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
        int cnt[26]{};
        int n = target.size();
        for (char c : s) {
            ++cnt[c - 'a'];
        }
        string ans;
        for (char c : target) {
            if (cnt[c - 'a'] == 0) {
                break;
            }
            --cnt[c - 'a'];
            ans.push_back(c);
        }
        for (int i = (int) ans.size(); i >= 0; --i) {
            if (i < n) {
                for (int c = target[i] - 'a' + 1; c < 26; ++c) {
                    if (cnt[c] == 0) {
                        continue;
                    }
                    --cnt[c];
                    string rest;
                    for (int x = 0; x < 26; ++x) {
                        rest.append(cnt[x], char('a' + x));
                    }
                    return ans.substr(0, i) + char('a' + c) + rest;
                }
            }
            if (i > 0) {
                ++cnt[ans[i - 1] - 'a'];
            }
        }
        return "";
    }
};
```

#### Go

```go
func lexGreaterPermutation(s string, target string) string {
	cnt := [26]int{}
	n := len(target)
	for i := 0; i < len(s); i++ {
		cnt[s[i]-'a']++
	}
	ans := make([]byte, 0, n)
	for i := 0; i < n; i++ {
		c := target[i]
		if cnt[c-'a'] == 0 {
			break
		}
		cnt[c-'a']--
		ans = append(ans, c)
	}
	for i := len(ans); i >= 0; i-- {
		if i < n {
			for c := int(target[i]-'a') + 1; c < 26; c++ {
				if cnt[c] == 0 {
					continue
				}
				cnt[c]--
				rest := make([]byte, 0, n-i-1)
				for x := 0; x < 26; x++ {
					for cnt[x] > 0 {
						rest = append(rest, byte('a'+x))
						cnt[x]--
					}
				}
				return string(ans[:i]) + string(byte('a'+c)) + string(rest)
			}
		}
		if i > 0 {
			cnt[ans[i-1]-'a']++
		}
	}
	return ""
}
```

#### TypeScript

```ts
function lexGreaterPermutation(s: string, target: string): string {
    const cnt = new Array<number>(26).fill(0);
    const n = target.length;
    for (const ch of s) {
        ++cnt[ch.charCodeAt(0) - 97];
    }
    const ans: string[] = [];
    for (const ch of target) {
        const code = ch.charCodeAt(0) - 97;
        if (cnt[code] === 0) {
            break;
        }
        --cnt[code];
        ans.push(ch);
    }
    for (let i = ans.length; i >= 0; --i) {
        if (i < n) {
            for (let c = target.charCodeAt(i) - 97 + 1; c < 26; ++c) {
                if (cnt[c] === 0) {
                    continue;
                }
                --cnt[c];
                let rest = '';
                for (let x = 0; x < 26; ++x) {
                    rest += String.fromCharCode(97 + x).repeat(cnt[x]);
                }
                return ans.slice(0, i).join('') + String.fromCharCode(97 + c) + rest;
            }
        }
        if (i > 0) {
            ++cnt[ans[i - 1].charCodeAt(0) - 97];
        }
    }
    return '';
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
    const cnt = new Array(26).fill(0);
    const n = target.length;
    for (const ch of s) {
        ++cnt[ch.charCodeAt(0) - 97];
    }
    const ans = [];
    for (const ch of target) {
        const code = ch.charCodeAt(0) - 97;
        if (cnt[code] === 0) {
            break;
        }
        --cnt[code];
        ans.push(ch);
    }
    for (let i = ans.length; i >= 0; --i) {
        if (i < n) {
            for (let c = target.charCodeAt(i) - 97 + 1; c < 26; ++c) {
                if (cnt[c] === 0) {
                    continue;
                }
                --cnt[c];
                let rest = '';
                for (let x = 0; x < 26; ++x) {
                    rest += String.fromCharCode(97 + x).repeat(cnt[x]);
                }
                return ans.slice(0, i).join('') + String.fromCharCode(97 + c) + rest;
            }
        }
        if (i > 0) {
            ++cnt[ans[i - 1].charCodeAt(0) - 97];
        }
    }
    return '';
};
```

#### C#

```cs
public class Solution {
    public string LexGreaterPermutation(string s, string target) {
        int[] cnt = new int[26];
        int n = target.Length;
        foreach (char ch in s) {
            ++cnt[ch - 'a'];
        }
        var ans = new StringBuilder();
        foreach (char ch in target) {
            if (cnt[ch - 'a'] == 0) {
                break;
            }
            --cnt[ch - 'a'];
            ans.Append(ch);
        }
        for (int i = ans.Length; i >= 0; --i) {
            if (i < n) {
                for (int c = target[i] - 'a' + 1; c < 26; ++c) {
                    if (cnt[c] == 0) {
                        continue;
                    }
                    --cnt[c];
                    var rest = new StringBuilder();
                    for (int x = 0; x < 26; ++x) {
                        while (cnt[x]-- > 0) {
                            rest.Append((char) ('a' + x));
                        }
                    }
                    return ans.ToString(0, i) + (char) ('a' + c) + rest.ToString();
                }
            }
            if (i > 0) {
                ++cnt[ans[i - 1] - 'a'];
            }
        }
        return "";
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
