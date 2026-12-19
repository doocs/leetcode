public class Node {
    public long val;
    public int originalIndex;
    public Node prev;
    public Node next;

    public Node(long val, int originalIndex) {
        this.val = val;
        this.originalIndex = originalIndex;
    }
}

public class Item : IComparable<Item> {
    public Node first;
    public Node second;
    public long pairSum;

    public Item(Node first, Node second, long pairSum) {
        this.first = first;
        this.second = second;
        this.pairSum = pairSum;
    }

    public int CompareTo(Item other) {
        if (pairSum == other.pairSum) {
            return first.originalIndex.CompareTo(other.first.originalIndex);
        }
        return pairSum.CompareTo(other.pairSum);
    }
}

public class Solution {
    public int MinimumPairRemoval(int[] nums) {
        var pq = new PriorityQueue<Item, Item>();
        bool[] merged = new bool[nums.Length];
        int inv = 0;
        int ans = 0;

        var nodes = new List<Node>();
        nodes.Add(new Node(nums[0], 0));

        for (int i = 1; i < nums.Length; i++) {
            nodes.Add(new Node(nums[i], i));

            nodes[i - 1].next = nodes[i];
            nodes[i].prev = nodes[i - 1];

            var item = new Item(nodes[i - 1], nodes[i], nodes[i - 1].val + nodes[i].val);
            pq.Enqueue(item, item);

            if (nums[i - 1] > nums[i]) {
                inv++;
            }
        }

        while (inv > 0) {
            if (pq.Count == 0) {
                break;
            }

            var cur = pq.Dequeue();
            Node first = cur.first;
            Node second = cur.second;
            long s = cur.pairSum;

            if (merged[first.originalIndex] || merged[second.originalIndex] || first.val + second.val != s) {
                continue;
            }

            ans++;

            if (first.val > second.val) {
                inv--;
            }

            Node prev = first.prev;
            Node next = second.next;

            first.next = next;
            if (next != null) {
                next.prev = first;
            }

            if (prev != null) {
                bool wasInv = prev.val > first.val;
                bool isInv = prev.val > s;

                if (wasInv && !isInv) {
                    inv--;
                } else if (!wasInv && isInv) {
                    inv++;
                }

                var leftItem = new Item(prev, first, prev.val + s);
                pq.Enqueue(leftItem, leftItem);
            }

            if (next != null) {
                bool wasInv = second.val > next.val;
                bool isInv = s > next.val;

                if (wasInv && !isInv) {
                    inv--;
                } else if (!wasInv && isInv) {
                    inv++;
                }

                var rightItem = new Item(first, next, s + next.val);
                pq.Enqueue(rightItem, rightItem);
            }

            first.val = s;
            merged[second.originalIndex] = true;
        }

        return ans;
    }
}
