<!-- solution:start -->

# 计数排序

计数排序是一个非基于比较的排序算法，是一种空间换时间的算法，是通过元素的值来确定元素的位置， 适用于非负整数的排序（如果负数需要排序，那么需要使所有元素都添加上 `0-min` 之后再减去该值）

算法描述:

- 给定原数组中元素值的范围 `[min, max]`
- 创建一个新数组 `c` ，其长度是 `max-min+1`，其元素默认值都是 `0`
- 遍历原数组中的元素，以原数组中的元素作为 `c` 数组的索引，以原数组中的元素出现次数作为 `c` 数组的元素值。
- 创建结果数组 `r`，起始索引 `i`
- 遍历数组 `c`，找出其中元素大于 `0` 的元素，将其对应的索引作为元素值填充到 `r` 数组中，每处理一次，`c` 中的元素值减 `1`，直到该元素值不大于 `0`，依次处理 `c` 中剩下的元素

## 算法分析

时间复杂度 $O(n + k)$，空间复杂度 $O(n + k)$。其中 $n$ 为排序数组长度，而 $k$ 为排序数组中数值的取值范围，当 $k \lt n$ 时，时间复杂度和空间复杂度均为 $O(n)$。

<!-- solution:end -->

## 代码示例

<!-- tabs:start -->

#### Nolang

```no
; Nolang 实现：切片通过可写输出参数组传回。
; 调用点写 `v, _ = counting-sort(min, max)`。

; 计数排序：值域 [min-v, max-v]，稳定
counting-sort = (min-v i64, max-v i64) (v []i64, r ?no) {
    r = nil
    k ?= max-v - min-v + 1
    cnt []i64 = with-cap-len(k, k)
    i <- [0..v.len()): {
        d ?= v[i] - min-v
        cnt[d] ?= cnt[d] + 1
    }
    i <- [1..k): {
        prev-i ?= i - 1
        cnt[i] ?= cnt[i] + cnt[prev-i]
    }
    out []i64 = with-cap-len(v.len(), v.len())
    last ?= v.len() - 1
    i = last
    (i >= 0) {
        x ?= v[i]
        d ?= x - min-v
        c1 ?= cnt[d] - 1
        out[c1] ?= x
        cnt[d] ?= c1
        i ?= i - 1
    }
    i <- [0..v.len()): {
        v[i] ?= out[i]
    }
}
```

<!-- tabs:end -->
