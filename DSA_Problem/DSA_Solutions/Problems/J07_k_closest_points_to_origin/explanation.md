# A. Problem Information
- **Problem ID:** J07
- **Title:** K Closest Points to Origin
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/k-closest-points-to-origin/
- **Topic(s):** J Heap Priority Queue, Geometry, Divide and Conquer, Quickselect
- **Pattern:** P110 · Top K Elements (Secondary: P117 · Quickselect)
- **Difficulty:** Medium

---

# B. Original Information from Excel
- **Approach:** Keep a size-K MIN-heap for the K largest; evict the root when a larger item arrives.
- **What You Learn:** Custom key
- **Complexity:** O(n log k)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

# C. Problem Understanding
Given an array of `points` where `points[i] = [x_i, y_i]` represents a point on the X-Y plane and an integer `k`, return the `k` closest points to the origin `(0, 0)`.
The distance between two points on the X-Y plane is the Euclidean distance: `sqrt(x_i^2 + y_i^2)`.
You may return the answer in **any order**. The answer is guaranteed to be unique (except for the order that it is in).

**Constraints:**
- `1 <= k <= points.length <= 10^4`
- `-10^4 <= x_i, y_i <= 10^4`

---

# D. Intuition
1. Since `sqrt(d)` is strictly increasing for `d >= 0`, comparing squared Euclidean distances `x^2 + y^2` preserves the exact same ordering while avoiding floating-point inaccuracies and `sqrt` overhead.
2. To find the `k` **smallest** distances, we maintain a **size-`k` max-heap** of `(distSq, index)`: the farthest of the `k` closest points sits at `top()`. Whenever a closer point arrives (`distSq < maxHeap.top().first`), we evict the farthest one and insert the new point.

---

# E. Optimal Approach
1. Initialize a max-heap `priority_queue<pair<long long, int>> maxHeap`.
2. For each point `i` from `0` to `n - 1`:
   - Compute `distSq = 1LL * x * x + 1LL * y * y`.
   - If `maxHeap.size() < k`, push `(distSq, i)`.
   - Else if `distSq < maxHeap.top().first`, pop `maxHeap` and push `(distSq, i)`.
3. Pop all `k` indices from `maxHeap` and collect `points[idx]` into `result`.

**Alternative (Quickselect):**
Using `std::nth_element` on `points` with a squared-distance comparator achieves `O(n)` average time and `O(1)` extra space, at the cost of `O(n^2)` worst-case (unless randomized/introselect is used) and mutating the input array.

---

# F. C++ Solution
Uses a size-`k` max-heap keyed by `long long` squared distance.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/J07_k_closest_points_to_origin/solution.cpp).

---

# G. Complexity Analysis
- **Time Complexity:** `O(n log k)` — Each of the `n` points performs at most one `pop` and one `push` on a heap of size at most `k`.
- **Auxiliary Space Complexity:** `O(k)` — The max-heap stores at most `k` `(distSq, index)` pairs (excluding output).
- **Total Space Complexity:** `O(n + k)`.

---

# H. Dry Run
`points = [[3, 3], [5, -1], [-2, 4]]`, `k = 2`
1. `i = 0 ([3, 3])`: `distSq = 18` → heap `[(18, 0)]`
2. `i = 1 ([5, -1])`: `distSq = 26` → heap `[(26, 1), (18, 0)]`
3. `i = 2 ([-2, 4])`: `distSq = 20 < 26` → pop `(26, 1)`, push `(20, 2)` → heap `[(20, 2), (18, 0)]`
4. Extract indices `2` and `0` → `[[-2, 4], [3, 3]]`.

---

# I. Edge Cases
- **`k = 1`:** Tracks the single closest point in `O(n)` time.
- **`k = points.length`:** Keeps all points in the heap and returns all of them.
- **Origin `[0, 0]` in input:** `distSq = 0`, handled cleanly.
- **Large coordinates:** Using `long long` for `x * x + y * y` prevents signed 32-bit overflow even if coordinates were larger than `10^4`.

---

# J. Correctness Explanation
`sqrt` is monotonically increasing on `[0, \infty)`, so `sqrt(a) < sqrt(b) <=> a < b`. By maintaining a max-heap of size `k`, after processing all `n` points, the heap contains the `k` points with the smallest squared distances.

---

# K. Additional Learning Information
- **Key Takeaway:** Avoid `sqrt()` when only comparing Euclidean distances; use `long long` for `x^2 + y^2`.
- **Pattern:** Top K Elements (`P110`), Quickselect (`P117`).
- **Common Mistakes:**
  - Using a min-heap of size `k` instead of a max-heap of size `k` (for `k` *smallest*, you need a *max*-heap).
  - Integer overflow in `x * x + y * y` if coordinates exceed `46340`.
- **Interview Tips:** Mention both the `O(n log k)` max-heap (streaming-friendly, doesn't mutate input) and `O(n)` Quickselect (`std::nth_element`).
- **Related Concepts:** Kth Largest Element in an Array (LC 215), Find K Closest Elements (LC 658).
