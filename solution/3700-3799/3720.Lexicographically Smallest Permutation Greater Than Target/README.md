---
comments: true
difficulty: 中等
rating: 1958
source: 第 472 场周赛 Q3
tags:
    - 贪心
    - 哈希表
    - 字符串
    - 计数
    - 枚举
---

<!-- problem:start -->

# [3720. 大于目标字符串的最小字典序排列](https://leetcode.cn/problems/lexicographically-smallest-permutation-greater-than-target)

[English Version](/solution/3700-3799/3720.Lexicographically%20Smallest%20Permutation%20Greater%20Than%20Target/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你两个长度均为 <code>n</code> 且仅由小写英文字母组成的字符串 <code>s</code> 和 <code>target</code>。</p>

<p>返回 <code>s</code> 的&nbsp;<strong class="something">字典序最小的排列</strong>，要求该排列&nbsp;<strong class="something">严格&nbsp;</strong>大于 <code>target</code>。如果 <code>s</code> 不存在任何字典序严格大于 <code>target</code> 的排列，则返回一个空字符串。</p>

<p>如果两个长度相同的字符串 <code>a</code> 和 <code>b</code> 在它们首次出现不同字符的位置上，字符串 <code>a</code> 对应的字母在字母表中出现在 <code>b</code> 对应字母的&nbsp;<strong class="something">后面&nbsp;</strong>，则字符串 <code>a</code>&nbsp;<strong class="something">字典序严格大于&nbsp;</strong>字符串 <code>b</code>。</p>

<p><strong class="something">排列&nbsp;</strong>是字符串中所有字符的一种重新排列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "abc", target = "bba"</span></p>

<p><strong>输出:</strong> <span class="example-io">"bca"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>s</code> 的排列（按字典序）有 <code>"abc"</code>, <code>"acb"</code>, <code>"bac"</code>, <code>"bca"</code>, <code>"cab"</code> 和 <code>"cba"</code>。</li>
	<li>字典序严格大于 <code>target</code> 的最小排列是 <code>"bca"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "leet", target = "code"</span></p>

<p><strong>输出:</strong> <span class="example-io">"eelt"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>s</code> 的排列（按字典序）有 <code>"eelt"</code>&nbsp;，<code>"eetl"</code>&nbsp;，<code>"elet"</code>&nbsp;，<code>"elte"</code>&nbsp;，<code>"etel"</code>&nbsp;，<code>"etle"</code>&nbsp;，<code>"leet"</code>&nbsp;，<code>"lete"</code>&nbsp;，<code>"ltee"</code>&nbsp;，<code>"teel"</code> ，<code>"tele"</code> 和 <code>"tlee"</code>。</li>
	<li>字典序严格大于 <code>target</code> 的最小排列是 <code>"eelt"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "baba", target = "bbaa"</span></p>

<p><strong>输出:</strong> <span class="example-io">""</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>s</code> 的排列（按字典序）有 <code>"aabb"</code>&nbsp;，<code>"abab"</code>&nbsp;，<code>"abba"</code>&nbsp;，<code>"baab"</code>&nbsp;，<code>"baba"</code> 和 <code>"bbaa"</code>。</li>
	<li>其中没有一个排列的字典序严格大于 <code>target</code>。因此，答案是 <code>""</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong class="something">提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length == target.length &lt;= 300</code></li>
	<li><code>s</code> 和 <code>target</code> 仅由小写英文字母组成。</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：贪心 + 回退

<!-- thinking:start -->

> **思考**
>
> 严格大于 $\textit{target}$ 的排列形如「公共前缀 + 更大字母 + 剩余升序」，公共前缀越长字典序越小。先尽量匹配 $\textit{target}$ 得到最长前缀，再从该处回退，在分歧位换上仍有剩余的最小更大字母。

<!-- thinking:end -->

答案要严格大于 $\textit{target}$，那么它一定形如：与 $\textit{target}$ 的某个前缀完全相同，在紧接着的位置放一个比 $\textit{target}$ 对应字符更大的字符，剩下的字符按升序排列。并且公共前缀越长，得到的排列越小，因此我们希望公共前缀尽可能长。

我们先用 $\textit{cnt}$ 统计字符串 $s$ 中每个字符的出现次数，然后从左到右尽可能多地匹配 $\textit{target}$：只要当前字符还有剩余就取出来接到答案后面，直到某个字符不够用为止，这样得到的就是最长的公共前缀。

接着我们从最长前缀处开始往回枚举「分歧位置」 $i$：在位置 $i$ 上放一个比 $\textit{target}[i]$ 大且仍有剩余的最小字符，如果放得下，就把剩余字符按升序拼接到后面并返回；否则把 $\textit{target}[i - 1]$ 退回 $\textit{cnt}$ 中，继续尝试更靠前的位置。注意当 $\textit{target}$ 本身就是 $s$ 的一个排列时，由于要求严格大于，位置 $n$ 上无字符可放，必须直接从最后一个位置开始回退。若所有位置都失败，说明不存在这样的排列，返回空字符串。

时间复杂度 $O(n|\Sigma|)$，空间复杂度 $O(n + |\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度，而 $|\Sigma| = 26$ 是字符集大小。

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
