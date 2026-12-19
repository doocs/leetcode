class Solution {
public:
    vector<int> treeQueries(int n, vector<vector<int>>& edges, vector<vector<int>>& queries) {
        vector<int> head(n + 1, -1);
        vector<int> to(2 * n);
        vector<int> weight(2 * n);
        vector<int> nxt(2 * n);
        int edgeCnt = 0;

        auto addEdge = [&](int u, int v, int w) {
            to[edgeCnt] = v;
            weight[edgeCnt] = w;
            nxt[edgeCnt] = head[u];
            head[u] = edgeCnt++;
        };

        for (const auto& e : edges) {
            addEdge(e[0], e[1], e[2]);
            addEdge(e[1], e[0], e[2]);
        }

        vector<int> tin(n + 1), tout(n + 1), depth(n + 1), edgeWeight(n + 1), parent(n + 1);
        vector<int> initialDist(n + 1);

        vector<int> currEdge = head;
        vector<int> stack;
        stack.reserve(n);
        stack.push_back(1);
        int timer = 1;
        tin[1] = 1;

        while (!stack.empty()) {
            int u = stack.back();
            int e = currEdge[u];
            if (e != -1) {
                currEdge[u] = nxt[e];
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

        auto update = [&](int x, int delta) {
            for (; x <= n + 1; x += x & -x) {
                bit[x] += delta;
            }
        };

        auto query = [&](int x) {
            int sum = 0;
            for (; x > 0; x -= x & -x) {
                sum += bit[x];
            }
            return sum;
        };

        vector<int> ans;
        ans.reserve(queries.size());

        for (const auto& q : queries) {
            if (q[0] == 1) {
                int u = q[1], v = q[2], wNew = q[3];
                int c = (depth[u] > depth[v]) ? u : v;
                int delta = wNew - edgeWeight[c];
                edgeWeight[c] = wNew;
                update(tin[c], delta);
                update(tout[c] + 1, -delta);
            } else {
                int x = q[1];
                ans.push_back(initialDist[x] + query(tin[x]));
            }
        }

        return ans;
    }
};