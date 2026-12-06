class Solution {
public:
    string decryptMessage(string s) {
        stringstream ss(s);
        string w, ans;
        while (ss >> w) {
            int i = w.find('#');
            int x = stoi(w.substr(i + 1)) % 26;
            for (int j = 0; j < i; j++) {
                ans += 'a' + (w[j] - 'a' - x + 26) % 26;
            }
            ans += ' ';
        }
        ans.pop_back();
        return ans;
    }
};