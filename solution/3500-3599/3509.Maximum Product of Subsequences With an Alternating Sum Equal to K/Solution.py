class Solution:
    def maxProduct(self, nums: list[int], k: int, limit: int) -> int:
        total_sum = sum(nums)
        if abs(k) > total_sum:
            return -1

        OFFSET = 1800

        def max_pos_product() -> int:
            mask0 = [0] * (limit + 1)
            mask1 = [0] * (limit + 1)
            is_active = [False] * (limit + 1)
            active_products = []

            for x in nums:
                if x == 0:
                    continue

                to_add0 = {}
                to_add1 = {}

                if x <= limit:
                    to_add1[x] = 1 << (OFFSET + x)

                for p in active_products:
                    np = p * x
                    if np <= limit:
                        s1 = mask0[p] << x
                        s0 = mask1[p] >> x
                        if s1:
                            to_add1[np] = to_add1.get(np, 0) | s1
                        if s0:
                            to_add0[np] = to_add0.get(np, 0) | s0

                touched = set(to_add0.keys()) | set(to_add1.keys())
                for np in touched:
                    if np in to_add0:
                        mask0[np] |= to_add0[np]
                    if np in to_add1:
                        mask1[np] |= to_add1[np]
                    if not is_active[np]:
                        is_active[np] = True
                        active_products.append(np)

            target_bit = OFFSET + k
            for p in range(limit, 0, -1):
                if is_active[p]:
                    if ((mask0[p] >> target_bit) & 1) or ((mask1[p] >> target_bit) & 1):
                        return p

            return -1

        def can_make_zero() -> bool:
            no0 = 0
            no1 = 0
            has0 = 0
            has1 = 0

            for x in nums:
                if x == 0:
                    new_has0 = has0 | has1 | no1
                    new_has1 = has1 | has0 | no0 | (1 << OFFSET)
                    has0 = new_has0
                    has1 = new_has1
                else:
                    add_no0 = no1 >> x
                    add_no1 = (no0 << x) | (1 << (OFFSET + x))

                    add_has0 = has1 >> x
                    add_has1 = has0 << x

                    no0 |= add_no0
                    no1 |= add_no1
                    has0 |= add_has0
                    has1 |= add_has1

            target_bit = OFFSET + k
            return bool(((has0 >> target_bit) & 1) or ((has1 >> target_bit) & 1))

        pos_ans = max_pos_product()
        if pos_ans != -1:
            return pos_ans

        if any(x == 0 for x in nums) and can_make_zero():
            return 0

        return -1
