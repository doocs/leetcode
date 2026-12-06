func decryptMessage(s string) string {
	words := strings.Fields(s)
	ans := make([]string, 0, len(words))
	for _, w := range words {
		i := strings.IndexByte(w, '#')
		x, _ := strconv.Atoi(w[i+1:])
		x %= 26
		t := make([]byte, i)
		for j := 0; j < i; j++ {
			t[j] = byte('a' + (int(w[j]-'a')-x+26)%26)
		}
		ans = append(ans, string(t))
	}
	return strings.Join(ans, " ")
}
