# A32 — First Missing Positive

## A. Problem Information
- **ID:** A32
- **Title:** First Missing Positive
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/first-missing-positive/
- **Topic(s):** Arrays and Hashing
- **Pattern:** P08 · Cyclic Sort
- **Difficulty:** Hard (`Advanced`)

---

## B. Original Information from Excel
- **Approach:** Values in 1..n: swap each value to index v-1 using a while loop; the first mismatch reveals the missing/duplicate value.
- **What You Learn:** Cyclic sort in O(1) space
- **Complexity:** O(n), O(1)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an unsorted integer array `nums`, return the smallest positive integer (`>= 1`) that is not present in `nums`.

- **Input:** `vector<int>& nums` of length `n` (`1 <= n <= 10^5`, `-2^31 <= nums[i] <= 2^31 - 1`).
- **Output:** `int` — the smallest missing positive integer.
- **Constraints:** Must run in $O(n)$ time and use $O(1)$ auxiliary space.
- **Key Observations:**
  1. For an array of length `n`, the smallest missing positive integer **must** lie in `[1, n + 1]`. (If all of `1, 2, ..., n` are present, the answer is `n + 1`; otherwise, at least one value in `[1, n]` is missing.)
  2. Numbers `<= 0` or `> n` cannot be the answer and can be ignored during placement.

---

## D. Intuition
If we could place every number `v` in `[1, n]` at index `v - 1`, then scanning from index `0` to `n - 1` would immediately reveal the first index `i` where `nums[i] != i + 1`, meaning `i + 1` is missing.

Because we can swap elements in place, we don't need extra space! Each swap puts at least one element into its final home position, so the total number of swaps across the entire array is at most `n`.

---

## E. Optimal Approach
1. Let `n = nums.size()`.
2. **Cyclic Sort Phase:** For `i = 0` to `n - 1`:
   - While `nums[i]` is in `[1, n]` AND `nums[nums[i] - 1] != nums[i]`:
     - Swap `nums[i]` with `nums[nums[i] - 1]`.
   - Note: Checking `nums[nums[i] - 1] != nums[i]` prevents infinite loops on duplicates.
3. **Scan Phase:** For `i = 0` to `n - 1`:
   - If `nums[i] != i + 1`, return `i + 1`.
4. If all `1..n` are in place, return `n + 1`.

---

## F. C++ Solution
Implements in-place cyclic sort placing each valid positive integer `v` in `[1, n]` at index `v - 1`, followed by a linear scan for the first mismatch.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A32_first_missing_positive/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — Although there is a `while` loop inside a `for` loop, every swap places at least one element `nums[i]` into its exact target index `nums[i] - 1` where it will never be swapped again. Thus, at most `n` swaps occur in total.
- **Auxiliary Space:** $O(1)$ — All swaps are done in-place using only a few integer variables.
- **Total Space:** $O(n)$ — Input array only.

---

## H. Dry Run
Input: `nums = [3, 4, -1, 1]` (`n = 4`)

**Cyclic Sort Phase:**
- `i = 0`: `nums[0] = 3` (in `[1, 4]`), `nums[2] = -1 != 3` → swap `nums[0]` and `nums[2]` → `[-1, 4, 3, 1]`.
  Now `nums[0] = -1` (out of range) → stop `while`.
- `i = 1`: `nums[1] = 4` (in `[1, 4]`), `nums[3] = 1 != 4` → swap `nums[1]` and `nums[3]` → `[-1, 1, 3, 4]`.
  Now `nums[1] = 1` (in `[1, 4]`), `nums[0] = -1 != 1` → swap `nums[1]` and `nums[0]` → `[1, -1, 3, 4]`.
  Now `nums[1] = -1` → stop `while`.
- `i = 2`: `nums[2] = 3`, `nums[2] == 3` → stop `while`.
- `i = 3`: `nums[3] = 4`, `nums[3] == 4` → stop `while`.

**Scan Phase:**
- `i = 0`: `nums[0] = 1 == 1`
- `i = 1`: `nums[1] = -1 != 2` → return `2`.

---

## I. Edge Cases
- **All negative / zero (`[-5, 0, -2]`):** No swaps happen; `i = 0` fails `nums[0] == 1` → returns `1`.
- **Contains `1..n` (`[1, 2, 3]`):** All elements match `i + 1` → returns `n + 1 = 4`.
- **Duplicates (`[1, 1]`):** `nums[nums[1] - 1] == nums[0] == 1 == nums[1]`, so `while` terminates without infinite loop; `i = 1` mismatches → returns `2`.
- **Extreme `INT_MIN` / `INT_MAX`:** Guarded by `nums[i] >= 1 && nums[i] <= n` before computing `nums[i] - 1` (no overflow).

---

## J. Correctness Explanation
**Invariant:** After the cyclic sort loop completes, for every value `v` in `[1, n]` that appeared at least once in the original array, `nums[v - 1] == v`.
- Proof: Whenever `v` is at some index `i != v - 1`, if `nums[v - 1] != v`, the `while` loop swaps `v` into index `v - 1`. Once `nums[v - 1] == v`, no future swap ever moves it out because we only swap into `nums[x - 1]` when `nums[x - 1] != x`.
- Therefore, `v` in `[1, n]` is missing from `nums` if and only if `nums[v - 1] != v`, and the first such `i` gives the smallest missing positive `i + 1`.

---

## K. Additional Learning Information
- **Key Takeaway:** When asked for $O(n)$ time and $O(1)$ space on an array where the answer is bounded by `n + 1`, use the array itself as a hash map via cyclic sort.
- **Pattern:** Cyclic Sort (`P08`).
- **Common Mistakes:**
  - Checking `nums[i] != i + 1` instead of `nums[nums[i] - 1] != nums[i]` in the `while` condition (causes infinite loop on duplicates!).
  - Computing `nums[i] - 1` before checking `nums[i] >= 1` (signed integer overflow on `INT_MIN`).
- **Interview Tips:** Explicitly explain why the nested `while` loop is still $O(n)$ amortized (each swap fixes at least one element's position).
- **Related Concepts:** Find All Duplicates in an Array (A31), Missing Number.
