static const auto fast_io = []() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}();

struct Element {
    int t;
    int c;
    int cnt;
};

class Solution {
public:
    bool canRemoveAll(vector<int>& types, vector<int>& colors, vector<int>& groupSize) {
        int n = types.size();
        vector<Element> st(n);
        int top = -1;

        for (int i = 0; i < n; ++i) {
            int t = types[i];
            if (groupSize[t] == 1) continue;
            int c = colors[i];

            if (top >= 0 && st[top].t == t && st[top].c == c) {
                if (++st[top].cnt == groupSize[t]) {
                    --top;
                }
            } else {
                ++top;
                st[top] = {t, c, 1};
            }
        }

        return top == -1;
    }
};