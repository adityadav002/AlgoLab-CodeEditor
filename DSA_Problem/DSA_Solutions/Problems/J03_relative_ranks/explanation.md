# A. Problem Information
- **Problem ID:** J03
- **Title:** Relative Ranks
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/relative-ranks/
- **Topic(s):** J Heap Priority Queue, Sorting
- **Pattern:** P110 · Top K Elements
- **Difficulty:** Easy

---

# B. Original Information from Excel
- **Approach:** Keep a size-K MIN-heap for the K largest; evict the root when a larger item arrives.
- **What You Learn:** Heap vs sort
- **Complexity:** O(n log k)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

# C. Problem Understanding
You are given an integer array `score` of size `n`, where `score[i]` is the score of the `i`-th athlete in a competition. All scores are guaranteed to be **unique**.
The athletes are placed based on their scores, where the 1st place athlete gets `"Gold Medal"`, 2nd gets `"Silver Medal"`, 3rd gets `"Bronze Medal"`, and `x`-th place (`x >= 4`) gets `to_string(x)`.

Return an array `answer` of size `n` where `answer[i]` is the rank of the `i`-th athlete.

**Constraints:**
- `n == score.length`
- `1 <= n <= 10^4`
- `0 <= score[i] <= 10^6`
- All values in `score` are unique.

---

# D. Intuition
To assign ranks `1..n` in decreasing order of `score` while preserving each athlete's original index, we can pair each `(score[i], i)` and either:
1. Push all pairs into a **max-heap** and pop them one by one from rank `1` to `n`, or
2. Sort an index array `[0..n-1]` by `score` descending.

Both run in `O(n log n)` time and `O(n)` space. Using a max-heap directly exercises `(score, index)` priority queue ordering.

---

# E. Optimal Approach
1. Create `answer` of size `n`.
2. Push `(score[i], i)` for all `0 <= i < n` into a max-heap `priority_queue<pair<int, int>>`.
3. For `rank = 1` to `n`:
   - Pop `(val, idx)` from the max-heap.
   - Assign `"Gold Medal"`, `"Silver Medal"`, `"Bronze Medal"` for `rank == 1, 2, 3`, or `to_string(rank)` otherwise to `answer[idx]`.
4. Return `answer`.

**Heap vs Sort Trade-off:**
- **Max-heap:** `O(n)` build if constructed from a pre-built vector, `O(n log n)` pops; cleanly models rank extraction.
- **Sorting indices:** Slightly better cache locality and lower constant factor in C++ (`std::sort` on `vector<int>` of indices).
- **Counting Sort:** Since `score[i] <= 10^6`, an `O(n + M)` bucket array is also possible, though it uses `O(M)` space.

---

# F. C++ Solution
Uses a max-heap of `(score, index)` pairs to assign ranks in descending order.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/J03_relative_ranks/solution.cpp).

---

# G. Complexity Analysis
- **Time Complexity:** `O(n log n)` — Inserting `n` pairs (or `O(n)` heapify) and popping `n` times, each taking `O(log n)`.
- **Auxiliary Space Complexity:** `O(n)` — For storing `n` pairs in the heap (excluding output `answer`).
- **Total Space Complexity:** `O(n)`.

---

# H. Dry Run
`score = [10, 3, 8, 9, 4]`
1. Push `(10, 0), (3, 1), (8, 2), (9, 3), (4, 4)` into `maxHeap`.
2. `rank = 1`: pop `(10, 0)` → `answer[0] = "Gold Medal"`.
3. `rank = 2`: pop `(9, 3)` → `answer[3] = "Silver Medal"`.
4. `rank = 3`: pop `(8, 2)` → `answer[2] = "Bronze Medal"`.
5. `rank = 4`: pop `(4, 4)` → `answer[4] = "4"`.
6. `rank = 5`: pop `(3, 1)` → `answer[1] = "5"`.
Result: `["Gold Medal", "5", "Bronze Medal", "Silver Medal", "4"]`.

---

# I. Edge Cases
- **`n = 1` (`score = [5]`):** Returns `["Gold Medal"]`.
- **`n = 2` (`score = [5, 10]`):** Returns `["Silver Medal", "Gold Medal"]`.
- **Already sorted or reverse sorted:** Works identically in `O(n log n)`.
- **Score `0`:** Handled normally since `0` is a valid non-negative integer.

---

# J. Correctness Explanation
Because all scores are unique, `pair<int, int>` ordering on `score[i]` produces a strict total order. The max-heap pops the `rank`-th largest score on the `rank`-th iteration, and storing the original index `i` ensures `answer[i]` receives the exact rank for athlete `i`.

---

# K. Additional Learning Information
- **Key Takeaway:** Pairing `(value, original_index)` lets you reorder elements by value via a heap or sort while writing results back to original positions.
- **Pattern:** Heap vs Sort / Top K Elements (`P110`).
- **Common Mistakes:**
  - Assigning `"1"`, `"2"`, `"3"` instead of `"Gold Medal"`, `"Silver Medal"`, `"Bronze Medal"`.
  - Using 0-based ranks instead of 1-based ranks for `rank >= 4`.
- **Interview Tips:** Mention both sorting indices and max-heap (`O(n log n)`), and note counting sort (`O(n + maxScore)`) if `maxScore` is small.
- **Related Concepts:** Sort Characters By Frequency (LC 451), Rank Transform of an Array (LC 1331).
