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
