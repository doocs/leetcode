class Solution:
    def canRemoveAll(
        self, types: list[int], colors: list[int], groupSize: list[int]
    ) -> bool:
        st = []  # stores [type, color, count]

        for t, c in zip(types, colors):
            req = groupSize[t]
            if req == 1:
                continue

            if st and st[-1][0] == t and st[-1][1] == c:
                st[-1][2] += 1
                if st[-1][2] == req:
                    st.pop()
            else:
                st.append([t, c, 1])

        return not st
