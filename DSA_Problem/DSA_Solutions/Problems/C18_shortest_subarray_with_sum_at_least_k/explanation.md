# C18 · Shortest Subarray with Sum at Least K

## A. Problem Information
- **ID:** C18
- **Title:** Shortest Subarray with Sum at Least K
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/
- **Topic(s):** Sliding Window, Monotonic Queue, Prefix Sum, Deque
- **Pattern:** P35 · Monotonic Deque Window (Secondary: P03 · Prefix Sum (1D))
- **Difficulty:** Hard (Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** `Keep INDICES with monotone values; pop back when dominated, pop front when out of the window.`
- **What You Learn (Hint / Learning):** `Why plain windows fail with negatives`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an integer array `nums` and an integer `k`, return the length of the **shortest non-empty subarray** of `nums` with a sum of at least `k`. If there is no such subarray, return `-1`.

**Input:** `vector<int>& nums`, `int k` (`1 <= nums.length <= 10^5`, `-10^5 <= nums[i] <= 10^5`, `1 <= k <= 10^9`).
**Output:** `int` — minimum length of a contiguous subarray with sum $\ge k$, or `-1` if none exists.

**Key Observations:**
- **Why plain sliding windows fail with negatives:** In a standard two-pointer window, if `sum >= k`, we shrink `left` assuming the sum will decrease, and if `sum < k`, we stop shrinking assuming further shrinking can't help. With negative numbers, shrinking past a negative element *increases* the sum, so a shorter valid subarray could be missed!
- Rewriting subarray sum `nums[i .. j-1]` as `prefix[j] - prefix[i]` turns the problem into: find the minimum `j - i` (`i < j`) such that `prefix[j] - prefix[i] >= k`.

---

## D. Intuition
To find the best `i < j` for each `j` in $O(1)$ amortized time, maintain a **monotonically increasing deque** `dq` of candidate start indices `i`:
1. **Pop front when valid (`prefix[j] - prefix[dq.front()] >= k`):** Once `dq.front()` forms a valid subarray ending at `j`, we record `j - dq.front()` and **pop `dq.front()`** because any future `j' > j` would produce a strictly longer subarray `j' - dq.front() > j - dq.front()`.
2. **Pop back when dominated (`prefix[j] <= prefix[dq.back()]`):** If a later index `j` has a smaller or equal prefix sum than `dq.back()`, then for any future `j' > j`, `j` gives both a larger-or-equal difference (`prefix[j'] - prefix[j] >= prefix[j'] - prefix[dq.back()]`) AND a shorter length (`j' - j < j' - dq.back()`). Thus `dq.back()` can never be optimal and is popped.

---

## E. Optimal Approach
1. Build `vector<long long> prefix(n + 1, 0)` where `prefix[i + 1] = prefix[i] + nums[i]`. (`long long` is required because sums can reach $\pm 10^{10}$.)
2. Initialize `deque<int> dq` and `minLen = n + 1`.
3. For `j` from `0` to `n`:
   - While `!dq.empty() && prefix[j] - prefix[dq.front()] >= k`:
     - `minLen = min(minLen, j - dq.front())`.
     - `dq.pop_front()`.
   - While `!dq.empty() && prefix[j] <= prefix[dq.back()]`:
     - `dq.pop_back()`.
   - `dq.push_back(j)`.
4. Return `minLen <= n ? minLen : -1`.

---

## F. C++ Solution
Combines a 64-bit `prefix` sum array with a monotonically increasing `std::deque<int>` of prefix indices.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/C18_shortest_subarray_with_sum_at_least_k/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n = \text{nums.size()}$. Building `prefix` takes $O(n)$, and each index `0..n` is pushed onto `dq` once and popped at most once.
- **Auxiliary Space Complexity:** $O(n)$ for the `prefix` array and `dq`.
- **Total Space Complexity:** $O(n)$ including the input vector `nums`.

---

## H. Dry Run
Input: `nums = [2, -1, 2]`, `k = 3`
- `prefix = [0, 2, 1, 3]`
- `j = 0` (`prefix[0] = 0`): `dq = [0]`
- `j = 1` (`prefix[1] = 2`): `2 - 0 = 2 < 3`; `2 > 0` -> `dq = [0, 1]`
- `j = 2` (`prefix[2] = 1`): `1 - 0 = 1 < 3`; `1 <= prefix[1]=2` -> pop `1`! `dq = [0, 2]`
- `j = 3` (`prefix[3] = 3`):
  - `3 - prefix[0] = 3 >= 3` -> `minLen = 3`, pop `0`.
  - `3 - prefix[2] = 2 < 3`.
  - `dq = [2, 3]`.
- Output: `3`.

---

## I. Edge Cases
- **Negative numbers causing non-monotonic sums:** Handled by prefix sums + monotonic deque.
- **No valid subarray (`nums = [1, 2], k = 4`):** `minLen` remains `n + 1`, returns `-1`.
- **Single element `>= k`:** `j - dq.front() == 1`, returns `1`.
- **Large sums (`10^5 * 10^5 = 10^{10}`):** `long long` prefix sums prevent 32-bit signed integer overflow.

---

## J. Correctness Explanation
**Invariant:** At each step `j`, `dq` contains all indices `i < j` that have not yet been paired with an earlier `j' < j` to achieve sum $\ge k$ AND are not dominated by any index `i' \in (i, j]` with `prefix[i'] <= prefix[i]`, ordered by strictly increasing `prefix` values.
- Since `dq` is strictly increasing in `prefix` value, if `prefix[j] - prefix[dq.front()] < k`, no other element in `dq` can satisfy `prefix[j] - prefix[i] >= k`.
- Conversely, any `dq.front()` that satisfies `>= k` at `j` has found its shortest possible `j - i` and can be permanently discarded.

---

## K. Additional Learning Information
- **Key Takeaway:** Negative numbers break plain sliding-window monotonicity; convert to **prefix sums + monotonic deque** to restore $O(n)$ efficiency.
- **Pattern:** P35 · Monotonic Deque Window (+ P03 · Prefix Sum (1D)).
- **Common Mistakes:**
  - Using `int` for `prefix` sums (overflows `2^31 - 1` when $n = 10^5$ and $|nums[i]| = 10^5$).
  - Trying to use a standard two-pointer sliding window without handling negative numbers.
- **Interview Tips:** Explicitly contrast this problem with Minimum Size Subarray Sum (LC 209, positive numbers only) to show you understand *why* negative numbers require the monotonic deque on prefix sums.
- **Related Concepts:** Minimum Size Subarray Sum (LC 209), Sliding Window Maximum (LC 239).
