# A31 — Find All Duplicates in an Array

## A. Problem Information
- **ID:** A31
- **Title:** Find All Duplicates in an Array
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/find-all-duplicates-in-an-array/
- **Topic(s):** Arrays and Hashing
- **Pattern:** P08 · Cyclic Sort (Index-as-Marker)
- **Difficulty:** Medium (`Medium`)

---

## B. Original Information from Excel
- **Approach:** Values in 1..n: swap each value to index v-1 using a while loop; the first mismatch reveals the missing/duplicate value.
- **What You Learn:** Index-as-marker
- **Complexity:** O(n), O(1)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an integer array `nums` of length `n` where all integers are in the range `[1, n]` and each integer appears **once** or **twice**, return an array of all the integers that appear **twice**.

- **Input:** `vector<int>& nums` with `1 <= n <= 10^5` and `1 <= nums[i] <= n`.
- **Output:** `vector<int>` containing every value appearing twice (in any order).
- **Constraint:** Must run in $O(n)$ time and use only $O(1)$ extra auxiliary space (excluding the output vector).
- **Key Observations:**
  1. Every value `v` maps cleanly to a valid 0-based array index `v - 1` in `[0, n - 1]`.
  2. Since values are strictly positive (`>= 1`), the sign bit of `nums[v - 1]` is unused and can act as a visited flag.

---

## D. Intuition
Normally, finding duplicates requires a hash set ($O(n)$ extra space) or sorting ($O(n \log n)$ time). Because all values lie in `[1, n]`, the array itself can serve as a hash table of size `n`.

When we see a value `v = abs(nums[i])`, we check the sign at its home index `idx = v - 1`:
- If `nums[idx]` is positive, this is the first time we have seen `v`, so we negate `nums[idx]` to mark `v` as seen.
- If `nums[idx]` is already negative, we have seen `v` before, so `v` is a duplicate!

---

## E. Optimal Approach
1. Initialize an empty result vector `duplicates`.
2. Iterate `i` from `0` to `n - 1`:
   - Let `idx = abs(nums[i]) - 1`. (Using `abs` because `nums[i]` may have been negated earlier.)
   - If `nums[idx] < 0`, `idx + 1` has already been visited once, so append `idx + 1` to `duplicates`.
   - Otherwise, negate `nums[idx]` (`nums[idx] = -nums[idx]`).
3. Return `duplicates`.

**Alternative (Cyclic Sort):**
Swap each `nums[i]` to `nums[nums[i] - 1]` until `nums[i] == nums[nums[i] - 1]` or `nums[i] == i + 1`, then collect all `nums[i]` where `nums[i] != i + 1`. Both approaches run in $O(n)$ time and $O(1)$ auxiliary space; sign-negation is slightly simpler and performs fewer writes.

---

## F. C++ Solution
Uses sign-negation (`abs(nums[i]) - 1`) in a single pass over `nums` to detect duplicates in-place without extra memory.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A31_find_all_duplicates_in_an_array/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — single pass through `nums`, with $O(1)$ work per element.
- **Auxiliary Space:** $O(1)$ — only loop and index variables are used (ignoring the output array required by the problem).
- **Total Space:** $O(n)$ — for the input array and up to $n/2$ elements in the output vector.

---

## H. Dry Run
Input: `nums = [4, 3, 2, 7, 8, 2, 3, 1]`

| `i` | `abs(nums[i])` | `idx` | `nums[idx]` before | Action | `nums` after | `duplicates` |
|---|---|---|---|---|---|---|
| 0 | 4 | 3 | 7 (>0) | Negate `nums[3]` | `[4, 3, 2, -7, 8, 2, 3, 1]` | `[]` |
| 1 | 3 | 2 | 2 (>0) | Negate `nums[2]` | `[4, 3, -2, -7, 8, 2, 3, 1]` | `[]` |
| 2 | 2 | 1 | 3 (>0) | Negate `nums[1]` | `[4, -3, -2, -7, 8, 2, 3, 1]` | `[]` |
| 3 | 7 | 6 | 3 (>0) | Negate `nums[6]` | `[4, -3, -2, -7, 8, 2, -3, 1]` | `[]` |
| 4 | 8 | 7 | 1 (>0) | Negate `nums[7]` | `[4, -3, -2, -7, 8, 2, -3, -1]` | `[]` |
| 5 | 2 | 1 | -3 (<0) | Push `2` | `[4, -3, -2, -7, 8, 2, -3, -1]` | `[2]` |
| 6 | 3 | 2 | -2 (<0) | Push `3` | `[4, -3, -2, -7, 8, 2, -3, -1]` | `[2, 3]` |
| 7 | 1 | 0 | 4 (>0) | Negate `nums[0]` | `[-4, -3, -2, -7, 8, 2, -3, -1]` | `[2, 3]` |

Output: `[2, 3]`.

---

## I. Edge Cases
- **Single element (`n = 1`, e.g., `[1]`):** No duplicates possible; returns `[]`.
- **All elements appear once (`[1, 2, 3]`):** Every index negated once; returns `[]`.
- **All elements appear twice (`[1, 1, 2, 2]`):** Returns `[1, 2]`.
- **Input mutation:** Modifies `nums` in place (allowed unless read-only).

---

## J. Correctness Explanation
**Invariant:** Before processing index `i`, `nums[k] < 0` if and only if the value `k + 1` has appeared an odd number of times (specifically once, since each value appears at most twice) among `nums[0..i-1]`.
- Since every `v` in `nums` satisfies `1 <= v <= n`, `v - 1` is always in `[0, n - 1]`.
- On the first occurrence of `v`, `nums[v - 1] > 0` and is flipped to negative.
- On the second occurrence of `v`, `nums[v - 1] < 0`, so `v` is added to `duplicates` exactly once.

---

## K. Additional Learning Information
- **Key Takeaway:** Whenever array values are constrained to `[1, n]`, the array indices `[0, n - 1]` can double as a boolean visited table via sign-flipping or cyclic sort.
- **Pattern:** Cyclic Sort / Index-as-Marker (`P08`).
- **Common Mistakes:**
  - Forgetting `abs(nums[i])` when computing `idx`, causing out-of-bounds negative indexing.
  - Using sign-flipping when values can be `0` or negative (in which case cyclic sort is needed instead).
- **Interview Tips:** Mention whether mutating the input array is acceptable; if not, explain that sign-flipping can be reversed in a second pass, or cyclic sort / hash set trade-offs.
- **Related Concepts:** First Missing Positive (A32), Find the Duplicate Number (Floyd's Cycle Detection).
