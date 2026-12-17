# A. Problem Information
- **Problem ID:** J05
- **Title:** Top K Frequent Elements
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/top-k-frequent-elements/
- **Topic(s):** J Heap Priority Queue, Hash Table, Bucket Sort
- **Pattern:** P110 · Top K Elements (Secondary: P15 · Counting / Bucket Sort)
- **Difficulty:** Medium

---

# B. Original Information from Excel
- **Approach:** Keep a size-K MIN-heap for the K largest; evict the root when a larger item arrives.
- **What You Learn:** Heap vs bucket
- **Complexity:** O(n log k)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

# C. Problem Understanding
Given an integer array `nums` and an integer `k`, return the `k` most frequent elements. You may return the answer in **any order**.

**Constraints:**
- `1 <= nums.length <= 10^5`
- `-10^4 <= nums[i] <= 10^4`
- `k` is in the range `[1, the number of unique elements in the array]`.
- It is guaranteed that the answer is **unique**.

---

# D. Intuition
First, count the frequency of each distinct element using a hash map in `O(n)` time.
Then we have two main ways to extract the top `k` elements by frequency:
1. **Size-`k` Min-Heap (`O(n log k)`):** Push `(freq, num)` pairs into a min-heap, popping whenever size exceeds `k`.
2. **Bucket Sort (`O(n)`):** Since every element's frequency is an integer in `[1, n]`, we can group elements into `n + 1` buckets indexed by frequency, and scan from frequency `n` down to `1` until we collect `k` elements. This achieves strictly linear `O(n)` time.

---

# E. Optimal Approach
1. Build a frequency map `freq` from `nums`.
2. Create `buckets` of size `n + 1`, where `buckets[c]` stores all numbers appearing `c` times.
3. Iterate `count` from `n` down to `1`:
   - Append elements from `buckets[count]` to `result` until `result.size() == k`.
4. Return `result`.

**Heap vs Bucket Sort Trade-off:**
- **Bucket Sort:** Optimal `O(n)` time and `O(n)` space.
- **Size-`k` Min-Heap:** `O(n log k)` time and `O(U + k)` space (`U` = unique elements). Better if frequencies were huge/unbounded (not bounded by `n`), though here `freq <= n` always holds.

---

# F. C++ Solution
Uses frequency counting + `O(n)` bucket sort.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/J05_top_k_frequent_elements/solution.cpp).

---

# G. Complexity Analysis
- **Time Complexity:** `O(n)` — Counting frequencies takes `O(n)` average time, filling `buckets` takes `O(U) <= O(n)`, and scanning buckets from `n` down to `1` visits each bucket and unique element at most once (`O(n)`).
- **Auxiliary Space Complexity:** `O(n)` — Hash map and `buckets` vector of size `n + 1`.
- **Total Space Complexity:** `O(n)`.

---

# H. Dry Run
`nums = [1, 1, 1, 2, 2, 3]`, `k = 2`, `n = 6`
1. `freq = {1: 3, 2: 2, 3: 1}`
2. `buckets`:
   - `buckets[1] = [3]`
   - `buckets[2] = [2]`
   - `buckets[3] = [1]`
   - `buckets[4..6] = []`
3. Scan `count = 6` down to `1`:
   - `count = 3`: push `1` (`result = [1]`)
   - `count = 2`: push `2` (`result = [1, 2]`), `result.size() == k`, stop.
Return `[1, 2]`.

---

# I. Edge Cases
- **All elements identical (`nums = [5, 5, 5]`, `k = 1`):** `buckets[3] = [5]`, returns `[5]`.
- **`k` equals number of unique elements:** Collects all unique elements from buckets.
- **Negative numbers (`nums = [-1, -1]`, `k = 1`):** Handled seamlessly by `unordered_map`.

---

# J. Correctness Explanation
Every unique element has a frequency in `[1, n]`, so it is placed in exactly one bucket. Scanning `buckets` from highest frequency `n` down to `1` visits elements in non-increasing order of frequency. Since the answer is guaranteed unique, stopping as soon as `k` elements are collected yields the exact top `k` most frequent elements.

---

# K. Additional Learning Information
- **Key Takeaway:** When sorting/selecting by frequency, the maximum possible frequency is `n`, which unlocks `O(n)` bucket sort.
- **Pattern:** Top K Elements (`P110`), Counting / Bucket Sort (`P15`).
- **Common Mistakes:**
  - Making `buckets` of size `n` instead of `n + 1` (causing out-of-bounds when all `n` elements are identical and frequency is `n`).
  - Not breaking out of the inner loop once `result.size() == k`.
- **Interview Tips:** Present the `O(n log k)` min-heap first as the general pattern, then optimize to `O(n)` bucket sort (or Quickselect).
- **Related Concepts:** Top K Frequent Words (LC 692), Sort Characters By Frequency (LC 451).
