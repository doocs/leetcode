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
