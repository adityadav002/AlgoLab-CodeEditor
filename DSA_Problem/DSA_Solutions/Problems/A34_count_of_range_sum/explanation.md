# A34 — Count of Range Sum

## A. Problem Information
- **ID:** A34
- **Title:** Count of Range Sum
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/count-of-range-sum/
- **Topic(s):** Arrays and Hashing
- **Pattern:** P03 · Prefix Sum (1D), P191 · Fenwick Tree (BIT)
- **Difficulty:** Hard (`Advanced`)

---

## B. Original Information from Excel
- **Approach:** Precompute running totals: sum(l..r) = P[r+1] - P[l]. Pad with a leading 0 to avoid edge cases.
- **What You Learn:** Prefix sums + ordered counting
- **Complexity:** O(n) build, O(1) query
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an integer array `nums` and two integers `lower` and `upper`, return the number of range sums `S(i, j)` (`0 <= i <= j < n`) that lie in `[lower, upper]` inclusive, where `S(i, j)` is the sum of elements between indices `i` and `j` inclusive.

- **Input:** `vector<int>& nums` (`1 <= nums.length <= 10^5`, `-2^31 <= nums[i] <= 2^31 - 1`), `int lower`, `int upper` (`-10^5 <= lower <= upper <= 10^5`).
- **Output:** `int` — number of valid subarrays.
- **Key Observations:**
  1. Using prefix sums `P` with `P[0] = 0` and `P[k] = nums[0] + ... + nums[k - 1]`, any subarray sum `S(i, j)` equals `P[j + 1] - P[i]`.
  2. The condition `lower <= P[j + 1] - P[i] <= upper` is equivalent to:
     $$P[j + 1] - \text{upper} \le P[i] \le P[j + 1] - \text{lower}$$
  3. Because `nums[k]` can be negative, prefix sums are **not** monotonic, so binary search on `P` alone does not work — we need dynamic ordered counting.

---

## D. Intuition
As we iterate over `P[0], P[1], ..., P[n]` from left to right, at step `j` we want to count how many **previously seen** prefix sums `P[i]` (`i < j`) fall inside the range `[P[j] - upper, P[j] - lower]`.

A **Fenwick Tree (Binary Indexed Tree)** supports point updates (`+1` when inserting `P[j]`) and prefix range-sum queries (`query(R) - query(L - 1)`) in $O(\log n)$ time. Because prefix sums can be huge (up to $\pm 10^{14}$), we coordinate-compress all `P[j]`, `P[j] - lower`, and `P[j] - upper` values first.

---

## E. Optimal Approach
1. Build `prefix` of size `n + 1` with `prefix[0] = 0` using `long long` to prevent overflow.
2. Collect all `prefix[k]`, `prefix[k] - lower`, and `prefix[k] - upper` into `coords`, sort, and deduplicate (`unique`).
3. Create a Fenwick Tree of size `coords.size()`.
4. For each `p` in `prefix`:
   - Map `p - upper` and `p - lower` to 1-based compressed IDs `leftId`, `rightId`.
   - Add `bit.query(rightId) - bit.query(leftId - 1)` to `count`.
   - Insert `p` into the BIT (`bit.add(getId(p), 1)`).
5. Return `count`.

**Alternative (Divide & Conquer / Merge Sort):**
During merge sort of `prefix`, for each `P[i]` in the left half, two pointers `lo` and `hi` in the sorted right half find all `P[j]` with `lower <= P[j] - P[i] <= upper` in $O(n \log n)$ time and $O(n)$ space. Both approaches have the same $O(n \log n)$ asymptotic complexity; Fenwick Tree directly illustrates ordered counting with BIT.

---

## F. C++ Solution
Uses 64-bit prefix sums, coordinate compression, and a Fenwick Tree (BIT) to count valid prior prefix sums in $O(n \log n)$ time.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A34_count_of_range_sum/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ — Sorting up to `3(n + 1)` coordinates takes $O(n \log n)$, and `n + 1` BIT queries/updates each take $O(\log n)$.
- **Auxiliary Space:** $O(n)$ — `prefix` (`n + 1`), `coords` (`<= 3n + 3`), and `FenwickTree` (`<= 3n + 3`).
- **Total Space:** $O(n)$.

---

## H. Dry Run
Input: `nums = [-2, 5, -1]`, `lower = -2`, `upper = 2`
- `prefix = [0, -2, 3, 2]`
- Process `p = 0`: query `[-2, 2]` → `0`; insert `0` (BIT has `{0}`).
- Process `p = -2`: query `[-4, 0]` → `0` is in range → `count += 1` (`1`); insert `-2` (BIT has `{-2, 0}`).
- Process `p = 3`: query `[1, 5]` → none in BIT → `count += 0`; insert `3` (BIT has `{-2, 0, 3}`).
- Process `p = 2`: query `[0, 4]` → `0` and `3` are in range → `count += 2` (`3`); insert `2`.
- Return `3` (subarrays `[-2]`, `[-2, 5, -1]`, `[-1]`).

---

## I. Edge Cases
- **Single element (`nums = [0]`, `lower = 0`, `upper = 0`):** `prefix = [0, 0]`; at second `0`, `0` is in `[0, 0]` → returns `1`.
- **Large values (`nums = [2147483647, -2147483648, -1, 0]`):** `long long` prefix sums prevent 32-bit overflow.
- **No valid ranges:** Returns `0`.

---

## J. Correctness Explanation
**Invariant:** Before processing `prefix[j]`, the Fenwick Tree contains the frequency of `prefix[i]` for all `0 <= i < j`.
- Querying `[prefix[j] - upper, prefix[j] - lower]` counts every `i < j` such that `prefix[j] - upper <= prefix[i] <= prefix[j] - lower`, which rearranges to `lower <= prefix[j] - prefix[i] <= upper`.
- Because `prefix[0] = 0` is processed first, subarrays starting at index `0` (`i = 0`) are automatically counted.

---

## K. Additional Learning Information
- **Key Takeaway:** Transform range-sum constraints into 2-sided inequalities on prefix sums, then use a Fenwick Tree (with coordinate compression) or Merge Sort to count valid pairs in $O(n \log n)$.
- **Pattern:** Prefix Sum (`P03`), Fenwick Tree / BIT (`P191`).
- **Common Mistakes:**
  - Using `int` instead of `long long` for prefix sums (overflows on `INT_MAX`).
  - Forgetting `prefix[0] = 0`, which misses subarrays starting at index `0`.
- **Interview Tips:** Mention both the Fenwick Tree + Coordinate Compression approach and the Merge Sort Counting approach.
- **Related Concepts:** Count of Smaller Numbers After Self, Reverse Pairs.
