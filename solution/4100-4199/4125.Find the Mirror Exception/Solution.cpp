class Solution {
public:
    int findMirrorException(vector<int>& nums) {
        unordered_set<int> st(nums.begin(), nums.end());
        for (int x : nums) {
            int y = 0, t = x;
            while (t) {
                y = y * 10 + t % 10;
                t /= 10;
            }
            if (!st.count(y)) {
                return x;
            }
        }
        return -1;
    }
};