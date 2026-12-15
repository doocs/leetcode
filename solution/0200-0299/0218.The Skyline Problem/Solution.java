class Solution {
    public List<List<Integer>> getSkyline(int[][] buildings) {
        int n = buildings.length;
        int[] edges = new int[2 * n];
        for (int i = 0; i < n; ++i) {
            edges[2 * i] = buildings[i][0];
            edges[2 * i + 1] = buildings[i][1];
        }
        Arrays.sort(edges);

        List<List<Integer>> ans = new ArrayList<>();
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(b[2], a[2]));
        int i = 0, prev = 0;
        for (int x : edges) {
            while (i < n && buildings[i][0] <= x) {
                pq.offer(buildings[i++]);
            }
            while (!pq.isEmpty() && pq.peek()[1] <= x) {
                pq.poll();
            }
            int height = pq.isEmpty() ? 0 : pq.peek()[2];
            if (height != prev) {
                ans.add(List.of(x, height));
                prev = height;
            }
        }
        return ans;
    }
}
