class Solution {
    record Node(int d, String s) {}

    public int sortArray(int[] nums, int[] pre, int[] cost) {
        int n = nums.length;
        String start = Arrays.toString(nums);
        String target = Arrays.toString(IntStream.range(0, n).toArray());

        Map<String, Integer> dist = new HashMap<>();
        dist.put(start, 0);
        PriorityQueue<Node> pq = new PriorityQueue<>(Comparator.comparingInt(Node::d));
        pq.offer(new Node(0, start));

        while (!pq.isEmpty()) {
            var cur = pq.poll();
            var d = cur.d();
            var x = cur.s();

            if (d > dist.get(x)) {
                continue;
            }
            if (x.equals(target)) {
                return d;
            }

            int[] a = Arrays.stream(x.substring(1, x.length() - 1).split(", "))
                          .mapToInt(Integer::parseInt)
                          .toArray();

            for (int i = 0; i < pre.length; i++) {
                int k = pre[i];
                int[] b = a.clone();
                for (int l = 0, r = k - 1; l < r; l++, r--) {
                    int t = b[l];
                    b[l] = b[r];
                    b[r] = t;
                }

                String y = Arrays.toString(b);
                int nd = d + cost[i];

                if (nd < dist.getOrDefault(y, Integer.MAX_VALUE)) {
                    dist.put(y, nd);
                    pq.offer(new Node(nd, y));
                }
            }
        }

        return -1;
    }
}
