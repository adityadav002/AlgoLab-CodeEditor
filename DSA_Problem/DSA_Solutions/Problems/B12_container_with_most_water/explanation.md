# B12 · Container With Most Water

## A. Problem Information
- **ID:** B12
- **Title:** Container With Most Water
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/container-with-most-water/
- **Topic(s):** Array, Two Pointers, Greedy
- **Pattern:** P20 · Opposite-Direction Two Pointers (Secondary: P126 · Sorting-Based Greedy)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Pointers at both ends of sorted/symmetric data; move the one that can only improve the answer, and be able to justify why.`
- **Hint / What You Learn:** `Move the shorter side`
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given an integer array `height` of length `n`, where vertical lines are drawn at `(i, 0)` to `(i, height[i])`, find two lines that together with the x-axis form a container holding the **maximum amount of water**.
- **Input / Output:**
  - Input: `vector<int>& height`
  - Output: `int` (maximum area)
- **Constraints:**
  - `2 <= height.length <= 10^5`
  - `0 <= height[i] <= 10^4`
- **Key Observations:**
  - Area between `l` and `r` (`l < r`) is `(r - l) * min(height[l], height[r])`.
  - Moving *any* pointer inward strictly decreases the width `r - l`. Therefore, the only way to obtain a larger area is to increase `min(height[l], height[r])`.

---

## D. Intuition
Start with the widest possible container (`l = 0, r = n - 1`). Suppose `height[l] <= height[r]`. The current container's height is limited by `height[l]`. If we keep `l` fixed and move `r` inward to any `k < r`, the new width `k - l` is smaller, and the new height `min(height[l], height[k])` is at most `height[l]`. Hence no pair `(l, k)` with `k < r` can ever beat `(l, r)`. Thus, `l` is completely done and we can safely advance `++l`. Symmetrically, if `height[r] < height[l]`, decrement `--r`.

---

## E. Optimal Approach
1. Initialize `l = 0`, `r = height.size() - 1`, `best = 0`.
2. While `l < r`:
   - Compute `area = min(height[l], height[r]) * (r - l)` and update `best = max(best, area)`.
   - If `height[l] <= height[r]`, `++l`.
   - Else `--r`.
3. Return `best`.

---

## F. C++ Solution
Uses opposite-direction pointers `l` and `r` with `long long` for area multiplication, always advancing the shorter wall.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/B12_container_with_most_water/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n = \text{height.size()}$. Each step moves `l` or `r` inward by 1, so the loop runs $n - 1$ times.
- **Auxiliary Space Complexity:** $O(1)$, using only constant extra variables.
- **Total Space Complexity:** $O(n)$ for the input array.

---

## H. Dry Run
Example: `height = [1, 8, 6, 2, 5, 4, 8, 3, 7]`
1. `l = 0 (1), r = 8 (7)`: `area = 1 * 8 = 8`, `best = 8`. `1 <= 7` -> `l = 1`.
2. `l = 1 (8), r = 8 (7)`: `area = 7 * 7 = 49`, `best = 49`. `8 > 7` -> `r = 7`.
3. `l = 1 (8), r = 7 (3)`: `area = 3 * 6 = 18`. `8 > 3` -> `r = 6`.
4. `l = 1 (8), r = 6 (8)`: `area = 8 * 5 = 40`. `8 <= 8` -> `l = 2`.
... remaining pairs all have width $\le 4$ and height $\le 8$, so area $\le 32 < 49$.
Result: `49`.

---

## I. Edge Cases
- Minimum size `n = 2` (`[0, 5]`): area is `0`.
- All heights equal (`[5, 5, 5, 5]`): maximum area is `5 * 3 = 15` on the first iteration.
- Strictly increasing or decreasing heights: handled in one linear sweep.

---

## J. Correctness Explanation
**Invariant:** Before each iteration, every pair `(i, j)` with `i < l` or `j > r` has area $\le$ `best`.
- Base case: `l = 0, r = n - 1`, vacuously true.
- Inductive step: Suppose `height[l] <= height[r]`. Then for every `k` with `l < k <= r`, `min(height[l], height[k]) * (k - l) <= height[l] * (r - l) <= best` (since `area(l, r)` is included in `best`). Thus `l` cannot be part of any strictly better pair with `j <= r`, preserving the invariant when `l` becomes `l + 1`. Symmetric argument holds for `height[r] < height[l]`.

---

## K. Additional Learning Information
- **Key Takeaway:** Always move the pointer at the *bottleneck* (shorter line); moving the taller line can never improve the bottleneck while shrinking width.
- **Pattern:** Opposite-Direction Two Pointers (`P20`).
- **Common Mistakes:**
  - Moving the taller pointer or using a nested $O(n^2)$ loop.
- **Interview Tips:** Practice stating the formal proof of why discarding the shorter line is safe—interviewers love this specific justification.
- **Related Concepts:** Trapping Rain Water (LC 42), Largest Rectangle in Histogram (LC 84).
