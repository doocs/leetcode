func calculateScore(word string, chars string, limits []int) int {
	var cnt [26]int
	for i := 0; i < len(word); i++ {
		cnt[word[i]-'a']++
	}

	total := 0
	for i := 0; i < len(chars); i++ {
		total += min(limits[i], cnt[chars[i]-'a'])
	}
	return total
}
