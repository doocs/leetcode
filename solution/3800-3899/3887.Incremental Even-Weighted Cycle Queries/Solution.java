class Solution {
    private int[] parent;
    private byte[] parity;
    private byte[] rank;

    private int find(int x) {
        if (parent[x] == x) return x;
        int p = parent[x];
        parent[x] = find(p);
        parity[x] ^= parity[p];
        return parent[x];
    }

    public int numberOfEdgesAdded(int n, int[][] edges) {
        parent = new int[n];
        parity = new byte[n];
        rank = new byte[n];

        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }

        int count = 0;
        for (int[] edge : edges) {
            int u = edge[0];
            int v = edge[1];
            int w = edge[2];

            int rootU = find(u);
            int rootV = find(v);

            if (rootU == rootV) {
                if ((parity[u] ^ parity[v]) == w) {
                    count++;
                }
            } else {
                if (rank[rootU] < rank[rootV]) {
                    parent[rootU] = rootV;
                    parity[rootU] = (byte) (parity[u] ^ parity[v] ^ w);
                } else {
                    parent[rootV] = rootU;
                    parity[rootV] = (byte) (parity[u] ^ parity[v] ^ w);
                    if (rank[rootU] == rank[rootV]) {
                        rank[rootU]++;
                    }
                }
                count++;
            }
        }

        return count;
    }
}