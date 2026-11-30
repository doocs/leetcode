class Solution {
    public long maxRevenue(int[] positions, int[] revenue, int gap, int boost) {
        int n = positions.length;
        long[] left = new long[n + 1];
        long[] right = new long[n + 1];

        for (int i = 0; i < n; i++) {
            int k = lowerBound(positions, positions[i] - gap + 1);
            left[i + 1] = Math.max(left[i], left[k] + revenue[i]);
        }

        for (int i = n - 1; i >= 0; i--) {
            int k = lowerBound(positions, positions[i] + gap);
            right[i] = Math.max(right[i + 1], revenue[i] + right[k]);
        }

        long ans = left[n];
        for (int i = 0; i < n; i++) {
            int l = lowerBound(positions, positions[i] - gap * 2 + 1);
            int r = lowerBound(positions, positions[i] + gap * 2);
            ans = Math.max(ans, left[l] + (long) boost * revenue[i] + right[r]);
        }
        return ans;
    }

    private int lowerBound(int[] nums, int target) {
        int l = 0, r = nums.length;
        while (l < r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] < target) {
                l = mid + 1;
            } else {
                r = mid;
            }
        }
        return l;
    }
}