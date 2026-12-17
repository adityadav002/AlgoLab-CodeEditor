# M18 — Longest Increasing Subsequence

## A. Problem Information
- **ID:** M18 (Num ID: 270)
- **Title:** Longest Increasing Subsequence
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/longest-increasing-subsequence/
- **Topic(s):** Dynamic Programming, Binary Search, Array
- **Primary Pattern:** P155 · Longest Increasing Subsequence
- **Secondary Patterns:** -
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `O(n^2) then O(n log n)`
- **What You Learn:** `O(n^2) then O(n log n)`
- **Complexity:** `O(n log n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an integer array `nums`, return the length of the **longest strictly increasing subsequence**.

- **Input:** `vector<int>& nums`
- **Output:** `int` — length of the LIS.
- **Constraints:**
  - `1 <= nums.length <= 2500`
  - `-10^4 <= nums[i] <= 10^4`
- **Key Observations:**
  - **Strictly increasing** means `nums[i_1] < nums[i_2] < ... < nums[i_k]` (equal elements cannot be consecutive in the subsequence).
  - Standard DP (`dp[i] = 1 + max(dp[j])` for `j < i, nums[j] < nums[i]`) takes `O(n^2)` time.
  - Using a `tails` array + binary search (`lower_bound`) improves time complexity to `O(n log n)`.

---

## D. Intuition
Maintain an array `tails` where `tails[k]` is the **minimum possible ending value** of an increasing subsequence of length `k + 1` seen so far.
- Notice that `tails` is always **strictly increasing**: if a length `k + 1` subsequence ends at `v`, removing its last element gives a length `k` subsequence ending at something `< v`, so `tails[k - 1] < v = tails[k]`.
- Because `tails` is sorted, for each new element `x`, we can binary search (`lower_bound`) for the first element `>= x`:
  - If no such element exists (`it == tails.end()`), `x` extends the longest subsequence so far -> append `x` to `tails`.
  - Otherwise, `*it = x` updates that position with a smaller (or equal) ending value, making it easier for future elements to extend it.

---

## E. Optimal Approach
1. Initialize an empty `vector<int> tails`.
2. For each `x` in `nums`:
   - Find `it = lower_bound(tails.begin(), tails.end(), x)` (first element `>= x`, since we need **strictly** increasing).
   - If `it == tails.end()`, `tails.push_back(x)`.
   - Else, `*it = x`.
3. Return `tails.size()`.

**Note:** `tails` does **not** necessarily store the actual LIS itself, only its length! (For non-decreasing subsequences, use `upper_bound` instead of `lower_bound`.)

---

## F. C++ Solution
Implements the `O(n log n)` patience-sorting / `tails` + `std::lower_bound` algorithm.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(n log n)` — Each of the `n` elements performs one binary search on `tails` (size at most `n`).
- **Auxiliary Space:** `O(n)` — For the `tails` vector in the worst case (strictly increasing input).
- **Total Space:** `O(n)`.

---

## H. Dry Run
`nums = [10, 9, 2, 5, 3, 7, 101, 18]`
1. `x = 10`: `tails = [10]`
2. `x = 9`: `lower_bound(9)` -> index 0 -> `tails = [9]`
3. `x = 2`: `lower_bound(2)` -> index 0 -> `tails = [2]`
4. `x = 5`: `lower_bound(5)` -> end -> `tails = [2, 5]`
5. `x = 3`: `lower_bound(3)` -> index 1 -> `tails = [2, 3]`
6. `x = 7`: `lower_bound(7)` -> end -> `tails = [2, 3, 7]`
7. `x = 101`: `lower_bound(101)` -> end -> `tails = [2, 3, 7, 101]`
8. `x = 18`: `lower_bound(18)` -> index 3 -> `tails = [2, 3, 7, 18]`
- **Result:** `tails.size() = 4` (e.g., `[2, 3, 7, 18]`).

---

## I. Edge Cases
- **Single element** (`[5]`): `tails = [5]`, returns `1`.
- **All identical** (`[7, 7, 7, 7]`): `lower_bound(7)` always points to index `0`, so `tails` stays `[7]`, returns `1`.
- **Strictly decreasing** (`[5, 4, 3, 2, 1]`): `tails` has size `1`, returns `1`.

---

## J. Correctness Explanation
- **Invariant:** After processing a prefix of `nums`, `tails[k]` equals the smallest possible tail of any strictly increasing subsequence of length `k + 1` within that prefix, and `tails` is strictly increasing.
- When `x` arrives, let `idx` be the first index with `tails[idx] >= x`:
  - `tails[idx - 1] < x` (if `idx > 0`), so appending `x` to the length-`idx` subsequence ending at `tails[idx - 1]` forms a valid strictly increasing subsequence of length `idx + 1` ending at `x`.
  - Since `x <= tails[idx]`, replacing `tails[idx]` with `x` either establishes a new length (if `idx == tails.size()`) or strictly improves/maintains the minimum tail for length `idx + 1`.

---

## K. Additional Learning Information
- **Key Takeaway:** `tails` + `lower_bound` gives `O(n log n)` for strictly increasing LIS; use `upper_bound` for non-decreasing LIS.
- **Pattern:** `P155 · Longest Increasing Subsequence`
- **Common Mistakes:**
  - Using `upper_bound` instead of `lower_bound` (which allows equal elements in the subsequence).
  - Assuming `tails` itself is a valid LIS (e.g. `[2, 5, 3]` -> `tails` becomes `[2, 3]`, which is valid, but `[3, 4, 1]` -> `tails` becomes `[1, 4]`, which is not a valid subsequence in original order).
- **Interview Tips:** Present the `O(n^2)` DP first to show the recurrence, then optimize to `O(n log n)` with `tails` + binary search.
- **Related Concepts:** Russian Doll Envelopes (2D LIS), Number of Longest Increasing Subsequence, Patience Sorting.
