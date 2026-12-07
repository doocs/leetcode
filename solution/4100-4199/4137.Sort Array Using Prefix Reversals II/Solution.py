class Solution:
    def sortArray(self, nums: list[int], pre: list[int], cost: list[int]) -> int:
        start = tuple(nums)
        target = tuple(range(len(nums)))
        dist = {start: 0}
        pq = [(0, start)]

        while pq:
            d, x = heappop(pq)
            if d > dist[x]:
                continue
            if x == target:
                return d

            for k, w in zip(pre, cost):
                y = x[:k][::-1] + x[k:]
                nd = d + w
                if nd < dist.get(y, inf):
                    dist[y] = nd
                    heappush(pq, (nd, y))

        return -1
