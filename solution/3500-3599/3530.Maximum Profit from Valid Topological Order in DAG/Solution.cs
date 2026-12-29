using System;
using System.Collections.Generic;
using System.Numerics;

public class Solution {
    public int MaxProfit(int n, int[][] edges, int[] score) {
        if (edges.Length == 0) {
            Array.Sort(score);
            int profit = 0;
            for (int i = 0; i < n; ++i) {
                profit += score[i] * (i + 1);
            }
            return profit;
        }

        uint[] req = new uint[n];
        foreach (var e in edges) {
            req[e[1]] |= (1U << e[0]);
        }
        for (int k = 0; k < n; ++k) {
            for (int i = 0; i < n; ++i) {
                if (((req[i] >> k) & 1) == 1) {
                    req[i] |= req[k];
                }
            }
        }

        uint[] groups = new uint[n];
        for (int i = 0; i < n; ++i) {
            groups[BitOperations.PopCount(req[i])] |= (1U << i);
        }

        int[] weight = new int[n];
        uint[] deps = new uint[n];
        uint[] bit = new uint[n];

        int rank = 0;
        for (int count = 0; count < n; ++count) {
            for (uint x = groups[count]; x != 0; x &= x - 1) {
                int i = BitOperations.TrailingZeroCount(x);
                bit[i] = (1U << rank);
                weight[rank] = score[i];
                for (uint y = req[i]; y != 0; y &= y - 1) {
                    deps[rank] |= bit[BitOperations.TrailingZeroCount(y)];
                }
                ++rank;
            }
        }

        int[] dp = new int[1 << n];
        uint[] required = new uint[33];
        uint all = (1U << n) - 1;

        for (uint visited = 0, last = 0; visited != all;) {
            int i = BitOperations.TrailingZeroCount(~visited);
            uint higher = last & (visited + 1);
            required[i] = deps[i] | required[BitOperations.TrailingZeroCount(higher)];
            last = higher | (1U << i);
            visited = last | required[i];

            int best = 0;
            int pos = BitOperations.PopCount(visited);
            for (uint x = last; x != 0; x &= x - 1) {
                int j = BitOperations.TrailingZeroCount(x);
                uint previous = visited ^ (1U << j);
                best = Math.Max(best, dp[previous] + weight[j] * pos);
            }
            dp[visited] = best;
        }

        return dp[all];
    }
}