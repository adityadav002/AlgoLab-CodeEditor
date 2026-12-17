# C17 · Subarrays with K Different Integers

## A. Problem Information
- **ID:** C17
- **Title:** Subarrays with K Different Integers
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/subarrays-with-k-different-integers/
- **Topic(s):** Sliding Window, Hash Table, Array, Counting
- **Pattern:** P33 · At Most K / Exactly K
- **Difficulty:** Hard (Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** `exactly(K) = atMost(K) - atMost(K-1); count subarrays by adding r-l+1 per step.`
- **What You Learn (Hint / Learning):** `Exactly-K decomposition`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an integer array `nums` and an integer `k`, return the number of **good subarrays** of `nums`.
A **good array** is an array where the number of different integers in that array is **exactly `k`**.

**Input:** `vector<int>& nums`, `int k` (`1 <= nums.length <= 2 * 10^4`, `1 <= nums[i], k <= nums.length`).
**Output:** `int` — number of contiguous subarrays with exactly `k` distinct integers.

**Key Observations:**
- "Exactly `k` distinct integers" is not monotonic under window shrinking/expanding, because expanding `right` with an already-present integer keeps the window valid, while shrinking `left` can either keep it valid or make it invalid.
- "At most `k` distinct integers" **is** monotonic: any subsegment of a valid window is also valid.

---

## D. Intuition
Using the `exactly(k) = atMost(k) - atMost(k - 1)` identity:
- `countAtMost(nums, k)` counts all subarrays with $1, 2, \dots, k$ distinct integers.
- `countAtMost(nums, k - 1)` counts all subarrays with $1, 2, \dots, k - 1$ distinct integers.
- Their difference is the exact count of subarrays with $k$ distinct integers.

---

## E. Optimal Approach
1. Define `countAtMost(nums, k)`:
   - If `k <= 0`, return `0` (a non-empty subarray always has at least 1 distinct integer).
   - Maintain `unordered_map<int, int> freq`, `left = 0`, `total = 0`.
   - For `right` from `0` to `n - 1`:
     - Increment `freq[nums[right]]`.
     - While `freq.size() > k`:
       - Decrement `freq[nums[left]]`; if it becomes `0`, erase `nums[left]` from `freq`.
       - Increment `left`.
     - Add `right - left + 1` to `total`.
   - Return `total`.
2. Return `countAtMost(nums, k) - countAtMost(nums, k - 1)`.

**Alternatives & Trade-offs:**
- Since `1 <= nums[i] <= n`, a `vector<int> freq(n + 1, 0)` with a `distinct` counter avoids hash map overhead and guarantees worst-case $O(1)$ per step, at the cost of $O(n)$ space instead of $O(k)$ space.

---

## F. C++ Solution
Uses `unordered_map<int, int>` in `countAtMost` to bound auxiliary space to $O(k)$ while keeping the `atMost(k) - atMost(k - 1)` decomposition clean.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/C17_subarrays_with_k_different_integers/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ expected, where $n = \text{nums.size()}$, as each of the two passes moves `left` and `right` at most $n$ steps.
- **Auxiliary Space Complexity:** $O(k)$, since `freq` holds at most `k + 1` distinct keys at any point.
- **Total Space Complexity:** $O(n)$ including the input vector `nums`.

---

## H. Dry Run
Input: `nums = [1, 2, 1, 2, 3]`, `k = 2`

- `countAtMost(nums, 2)`:
  - `right=0` (`1`): `left=0`, `+1` (`1`)
  - `right=1` (`2`): `left=0`, `+2` (`3`)
  - `right=2` (`1`): `left=0`, `+3` (`6`)
  - `right=3` (`2`): `left=0`, `+4` (`10`)
  - `right=4` (`3`): `{1,2,3}` -> shrink `left` to `3` (`{2,3}`), `+2` (`12`)
- `countAtMost(nums, 1)`:
  - `right=0..4`: each element differs from its neighbor, so `left == right` every step -> `1 + 1 + 1 + 1 + 1 = 5`.
- Result: `12 - 5 = 7`.

---

## I. Edge Cases
- **`k == 1`:** `countAtMost(nums, 0)` returns `0`, so result is `countAtMost(nums, 1)`.
- **`k > distinct(nums)`:** Both `countAtMost(k)` and `countAtMost(k - 1)` equal `n * (n + 1) / 2`, returning `0`.
- **All elements equal (`[1, 1, 1], k = 1`):** `countAtMost(1) = 6`, `countAtMost(0) = 0`, returns `6`.

---

## J. Correctness Explanation
**Invariant:** In `countAtMost(nums, k)`, after the `while` loop at `right`, `left` is the smallest index such that `nums[left..right]` has $\le k$ distinct integers.
- Every subarray `nums[i..right]` with `left <= i <= right` has $\le k$ distinct integers (monotonicity of distinct count), and any `i < left` has $> k$.
- Thus `right - left + 1` is the exact count of valid subarrays ending at `right`.
- Subtracting `countAtMost(nums, k - 1)` from `countAtMost(nums, k)` leaves only subarrays with **exactly** `k` distinct integers.

---

## K. Additional Learning Information
- **Key Takeaway:** `exactly(K) = atMost(K) - atMost(K - 1)` is the canonical trick for counting subarrays with an exact constraint when "at most $K$" is monotonic.
- **Pattern:** P33 · At Most K / Exactly K.
- **Common Mistakes:**
  - Forgetting to `erase` keys when their count hits `0`.
  - Returning `0` instead of `atMost(k)` when `k == 1` (if `k - 1 = 0` isn't handled).
- **Interview Tips:** Mention that a 3-pointer single-pass solution also exists, but `atMost(K) - atMost(K - 1)` is far less error-prone and has the same $O(n)$ asymptotic complexity.
- **Related Concepts:** Count Number of Nice Subarrays (LC 1248), Fruit Into Baskets (LC 904).
