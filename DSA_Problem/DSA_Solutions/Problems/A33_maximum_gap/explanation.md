# A33 — Maximum Gap

## A. Problem Information
- **ID:** A33
- **Title:** Maximum Gap
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/maximum-gap/
- **Topic(s):** Arrays and Hashing
- **Pattern:** P15 · Counting / Bucket Sort, P186 · Pigeonhole Principle
- **Difficulty:** Hard (`Advanced`)

---

## B. Original Information from Excel
- **Approach:** When the value range (or frequency range) is small, bucket instead of comparison sorting.
- **What You Learn:** Pigeonhole buckets
- **Complexity:** O(n + range)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an integer array `nums`, return the maximum difference between two successive elements in its sorted form. If the array contains fewer than two elements, return `0`.

- **Input:** `vector<int>& nums` (`1 <= nums.length <= 10^5`, `0 <= nums[i] <= 10^9`).
- **Output:** `int` — maximum gap between adjacent elements in sorted order.
- **Constraint:** Must run in **linear time** $O(n)$ and use **linear extra space** $O(n)$.
- **Key Observations:**
  1. Comparison sorting takes $O(n \log n)$, which violates the linear time requirement.
  2. The value range is up to `10^9`, so plain counting sort of size `maxVal - minVal` would exceed memory limits.
  3. By the **Pigeonhole Principle**, if `n` numbers span `[minVal, maxVal]`, there are `n - 1` gaps summing to `maxVal - minVal`. Therefore, the maximum gap is **at least** $\lceil (\text{maxVal} - \text{minVal}) / (n - 1) \rceil$.

---

## D. Intuition
If we choose a bucket width `b = ceil((maxVal - minVal) / (n - 1))` (with `b >= 1`), any two numbers falling into the **same** bucket differ by at most `b - 1`, which is strictly less than the guaranteed maximum gap `>= b`!

Therefore, we **never** need to sort inside a bucket. We only need to track the minimum and maximum value inside each non-empty bucket, and the maximum gap must occur between the `max` of one non-empty bucket and the `min` of the next non-empty bucket.

---

## E. Optimal Approach
1. If `n < 2`, return `0`.
2. Find `minVal` and `maxVal` of `nums`. If `minVal == maxVal`, return `0`.
3. Compute:
   - `bucketSize = max(1, ceil((maxVal - minVal) / (n - 1)))`
   - `bucketCount = (maxVal - minVal) / bucketSize + 1`
4. Maintain `bucketMin`, `bucketMax`, and `bucketUsed` arrays of size `bucketCount`.
5. For each `num` in `nums`:
   - `idx = (num - minVal) / bucketSize`
   - Update `bucketUsed[idx] = true`, `bucketMin[idx]`, and `bucketMax[idx]`.
6. Scan buckets `0` to `bucketCount - 1`, tracking `prevMax = minVal`:
   - For each used bucket `i`, update `maxGap = max(maxGap, bucketMin[i] - prevMax)` and `prevMax = bucketMax[i]`.
7. Return `maxGap`.

**Alternative:** Radix Sort (base $2^{16}$ or base $10$) also runs in $O(n)$ time and $O(n)$ space, though Pigeonhole Bucketing requires only 1 pass after finding `min`/`max`.

---

## F. C++ Solution
Uses Pigeonhole Principle bucketing so intra-bucket differences can be ignored and only `min`/`max` per bucket are stored.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A33_maximum_gap/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — Finding `min`/`max` is $O(n)$, placing elements into buckets is $O(n)$, and scanning `bucketCount <= n` buckets is $O(n)$.
- **Auxiliary Space:** $O(n)$ — `bucketCount` is at most `n`, so `bucketMin`, `bucketMax`, and `bucketUsed` each take $O(n)$ space.
- **Total Space:** $O(n)$ — Input array plus $O(n)$ bucket arrays.

---

## H. Dry Run
Input: `nums = [3, 6, 9, 1]` (`n = 4`)
- `minVal = 1`, `maxVal = 9`, `range = 8`.
- `bucketSize = ceil(8 / 3) = 3`.
- `bucketCount = 8 / 3 + 1 = 3` (buckets `[1,3]`, `[4,6]`, `[7,9]`).
- Place elements:
  - `3`: `idx = (3 - 1) / 3 = 0` → bucket 0: `[3, 3]`
  - `6`: `idx = (6 - 1) / 3 = 1` → bucket 1: `[6, 6]`
  - `9`: `idx = (9 - 1) / 3 = 2` → bucket 2: `[9, 9]`
  - `1`: `idx = (1 - 1) / 3 = 0` → bucket 0: `[1, 3]`
- Scan buckets (`prevMax = 1`, `maxGap = 0`):
  - Bucket 0: `maxGap = max(0, 1 - 1) = 0`, `prevMax = 3`
  - Bucket 1: `maxGap = max(0, 6 - 3) = 3`, `prevMax = 6`
  - Bucket 2: `maxGap = max(3, 9 - 6) = 3`, `prevMax = 9`
- Return `3`.

---

## I. Edge Cases
- **`n < 2` (e.g., `[10]`):** Returns `0`.
- **All elements equal (`[5, 5, 5]`):** `minVal == maxVal` → returns `0` immediately (avoids division by zero if `bucketSize` were `0`).
- **Large values (`[0, 1000000000]`):** `long long` prevents overflow in `maxVal - minVal` and `(num - minVal)`.

---

## J. Correctness Explanation
By the Pigeonhole Principle, the average gap between the `n` sorted elements is $(\text{maxVal} - \text{minVal}) / (n - 1)$. At least one adjacent pair in the sorted array must have a difference $\ge \lceil (\text{maxVal} - \text{minVal}) / (n - 1) \rceil = \text{bucketSize}$.
Any two elements in the same bucket `[minVal + k * bucketSize, minVal + (k + 1) * bucketSize - 1]` differ by at most `bucketSize - 1`, so no intra-bucket pair can achieve the maximum gap. Hence, the maximum gap must occur between the maximum of one non-empty bucket and the minimum of the next non-empty bucket.

---

## K. Additional Learning Information
- **Key Takeaway:** Pigeonhole Principle lets you bound the answer from below and discard intra-bucket comparisons.
- **Pattern:** Counting / Bucket Sort (`P15`), Pigeonhole Principle (`P186`).
- **Common Mistakes:**
  - Setting `bucketSize = (maxVal - minVal) / (n - 1)` using floor division instead of ceiling division (can make `bucketSize = 0` when `maxVal - minVal < n - 1`).
  - Integer overflow in `maxVal - minVal` or `range + n - 2`.
- **Interview Tips:** Mention both Pigeonhole Bucketing and Radix Sort as valid $O(n)$ approaches, and explain why Pigeonhole avoids sorting inside buckets.
- **Related Concepts:** Bucket Sort, Radix Sort, Pigeonhole Principle.
