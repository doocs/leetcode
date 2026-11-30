class Solution {
public:
    long long maxRevenue(vector<int>& positions, vector<int>& revenue, int gap, int boost) {
        int n = positions.size();
        vector<long long> left(n + 1), right(n + 1);

        for (int i = 0; i < n; i++) {
            int k = lower_bound(positions.begin(), positions.end(), positions[i] - gap + 1) - positions.begin();
            left[i + 1] = max(left[i], left[k] + revenue[i]);
        }

        for (int i = n - 1; i >= 0; i--) {
            int k = lower_bound(positions.begin(), positions.end(), positions[i] + gap) - positions.begin();
            right[i] = max(right[i + 1], revenue[i] + right[k]);
        }

        long long ans = left[n];
        for (int i = 0; i < n; i++) {
            int l = lower_bound(positions.begin(), positions.end(), positions[i] - gap * 2 + 1) - positions.begin();
            int r = lower_bound(positions.begin(), positions.end(), positions[i] + gap * 2) - positions.begin();
            ans = max(ans, left[l] + (long long) boost * revenue[i] + right[r]);
        }
        return ans;
    }
};