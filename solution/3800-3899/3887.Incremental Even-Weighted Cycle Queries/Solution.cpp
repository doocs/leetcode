static const auto fast_io = []() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}();

class Solution {
    vector<int> parent;
    vector<uint8_t> parity;
    vector<uint8_t> rank;

    inline int find(int x) {
        if (parent[x] == x) return x;
        int p = parent[x];
        parent[x] = find(p);
        parity[x] ^= parity[p];
        return parent[x];
    }

public:
    int numberOfEdgesAdded(int n, vector<vector<int>>& edges) {
        parent.resize(n);
        iota(parent.begin(), parent.end(), 0);
        parity.assign(n, 0);
        rank.assign(n, 0);

        int count = 0;
        for (const auto& e : edges) {
            int u = e[0], v = e[1], w = e[2];
            int rootU = find(u);
            int rootV = find(v);

            if (rootU == rootV) {
                if ((parity[u] ^ parity[v]) == w) {
                    count++;
                }
            } else {
                if (rank[rootU] < rank[rootV]) {
                    parent[rootU] = rootV;
                    parity[rootU] = parity[u] ^ parity[v] ^ w;
                } else {
                    parent[rootV] = rootU;
                    parity[rootV] = parity[u] ^ parity[v] ^ w;
                    if (rank[rootU] == rank[rootV]) {
                        rank[rootU]++;
                    }
                }
                count++;
            }
        }

        return count;
    }
};