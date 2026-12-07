class Solution {
public:
    int sortArray(vector<int>& nums, vector<int>& pre, vector<int>& cost) {
        using State = vector<int>;
        using Node = pair<int, State>;

        int n = nums.size();
        State target(n);
        iota(target.begin(), target.end(), 0);

        map<State, int> dist;
        dist[nums] = 0;

        priority_queue<Node, vector<Node>, greater<>> pq;
        pq.emplace(0, nums);

        while (!pq.empty()) {
            auto [d, x] = pq.top();
            pq.pop();

            if (d > dist[x]) {
                continue;
            }
            if (x == target) {
                return d;
            }

            for (int i = 0; i < pre.size(); i++) {
                auto y = x;
                ranges::reverse(y.begin(), y.begin() + pre[i]);
                int nd = d + cost[i];

                if (!dist.contains(y) || nd < dist[y]) {
                    dist[y] = nd;
                    pq.emplace(nd, y);
                }
            }
        }

        return -1;
    }
};
