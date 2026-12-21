using System;
using System.Numerics;

public class Solution {
    public int MinActivationCost(int[][] edges, int[] values) {
        int n = values.Length;
        byte[] parity = new byte[n];
        for (int i = 0; i < n; i++) {
            parity[i] = (byte)(BitOperations.PopCount((uint)values[i]) & 1);
        }

        const int INF = 2_000_000_001;
        int[] best = new int[n];
        Array.Fill(best, INF);
        int ans = INF;

        foreach (var edge in edges) {
            int u = edge[0];
            int v = edge[1];
            int cost = edge[2];

            if (cost >= ans) continue;

            if (parity[u] == parity[v]) {
                ans = cost;
            } else {
                int center = (parity[u] == 0) ? u : v;
                int b = best[center];
                if (b != INF) {
                    ans = Math.Min(ans, b + cost);
                }
                if (cost < b) {
                    best[center] = cost;
                }
            }
        }

        return ans == INF ? -1 : ans;
    }

    public int MinCost(int[][] edges, int[] values) {
        return MinActivationCost(edges, values);
    }
}