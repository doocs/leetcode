class Solution {
    Map<Integer, List<Integer>> g = new HashMap<>();
    List<int[]> ans = new ArrayList<>();

    public int[][] validArrangement(int[][] pairs) {
        Map<Integer, Integer> indeg = new HashMap<>();
        for (int[] p : pairs) {
            g.computeIfAbsent(p[0], k -> new ArrayList<>()).add(p[1]);
            indeg.merge(p[1], 1, Integer::sum);
        }

        int start = pairs[0][0];
        for (int u : g.keySet()) {
            if (g.get(u).size() == indeg.getOrDefault(u, 0) + 1) {
                start = u;
                break;
            }
        }

        dfs(start);
        Collections.reverse(ans);
        return ans.toArray(new int[ans.size()][]);
    }

    private void dfs(int u) {
        List<Integer> vs = g.get(u);
        while (vs != null && !vs.isEmpty()) {
            int v = vs.remove(vs.size() - 1);
            dfs(v);
            ans.add(new int[] {u, v});
        }
    }
}