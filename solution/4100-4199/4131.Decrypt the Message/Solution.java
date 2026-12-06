class Solution {
    public String decryptMessage(String s) {
        StringBuilder ans = new StringBuilder();
        for (String w : s.split(" ")) {
            int i = w.indexOf('#');
            int x = Integer.parseInt(w.substring(i + 1)) % 26;
            for (int j = 0; j < i; j++) {
                char c = (char) ('a' + (w.charAt(j) - 'a' - x + 26) % 26);
                ans.append(c);
            }
            ans.append(' ');
        }
        return ans.substring(0, ans.length() - 1);
    }
}