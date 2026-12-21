static const auto fast_io = []() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}();

class Solution {
public:
    vector<int> treeQueries(int n, vector<vector<int>>& edges, vector<vector<int>>& queries) {
        vector<int> head(n + 1, -1);
        vector<int> to(2 * n);
        vector<int> weight(2 * n);
        vector<int> nxt(2 * n);
        int edge_cnt = 0;

        auto add_edge = [&](int u, int v, int w) {
            to[edge_cnt] = v;
            weight[edge_cnt] = w;
            nxt[edge_cnt] = head[u];
            head[u] = edge_cnt++;
        };

        for (const auto& e : edges) {
            add_edge(e[0], e[1], e[2]);
            add_edge(e[1], e[0], e[2]);
        }

        vector<int> tin(n + 1), tout(n + 1), depth(n + 1), edgeWeight(n + 1), parent(n + 1);
        vector<int> initialDist(n + 1);

        vector<int> curr_edge = head;
        vector<int> stack;
        stack.reserve(n);
        stack.push_back(1);
        int timer = 1;
        tin[1] = 1;

        while (!stack.empty()) {
            int u = stack.back();
            int e = curr_edge[u];
            if (e != -1) {
                curr_edge[u] = nxt[e];
                int v = to[e];
                int w = weight[e];
                if (v != parent[u]) {
                    parent[v] = u;
                    depth[v] = depth[u] + 1;
                    edgeWeight[v] = w;
                    initialDist[v] = initialDist[u] + w;
                    tin[v] = ++timer;
                    stack.push_back(v);
                }
            } else {
                tout[u] = timer;
                stack.pop_back();
            }
        }

        vector<int> bit(n + 2, 0);

        auto bit_add = [&](int idx, int val) {
            for (; idx <= n + 1; idx += idx & -idx) {
                bit[idx] += val;
            }
        };

        auto bit_query = [&](int idx) {
            int sum = 0;
            for (; idx > 0; idx -= idx & -idx) {
                sum += bit[idx];
            }
            return sum;
        };

        vector<int> ans;
        ans.reserve(queries.size());

        for (const auto& q : queries) {
            if (q[0] == 1) {
                int u = q[1], v = q[2], w_new = q[3];
                int c = (depth[u] > depth[v]) ? u : v;
                int delta = w_new - edgeWeight[c];
                edgeWeight[c] = w_new;
                bit_add(tin[c], delta);
                bit_add(tout[c] + 1, -delta);
            } else {
                int x = q[1];
                ans.push_back(initialDist[x] + bit_query(tin[x]));
            }
        }

        return ans;
    }
};