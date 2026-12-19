public class Solution {
    private int[] parent;
    private byte[] parity;
    private byte[] rank;

    private int Find(int x) {
        if (parent[x] == x) return x;
        int p = parent[x];
        parent[x] = Find(p);
        parity[x] ^= parity[p];
        return parent[x];
    }

    public int NumberOfEdgesAdded(int n, int[][] edges) {
        parent = new int[n];
        parity = new byte[n];
        rank = new byte[n];

        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }

        int count = 0;
        foreach (var edge in edges) {
            int u = edge[0];
            int v = edge[1];
            int w = edge[2];

            int rootU = Find(u);
            int rootV = Find(v);

            if (rootU == rootV) {
                if ((parity[u] ^ parity[v]) == w) {
                    count++;
                }
            } else {
                if (rank[rootU] < rank[rootV]) {
                    parent[rootU] = rootV;
                    parity[rootU] = (byte)(parity[u] ^ parity[v] ^ w);
                } else {
                    parent[rootV] = rootU;
                    parity[rootV] = (byte)(parity[u] ^ parity[v] ^ w);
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