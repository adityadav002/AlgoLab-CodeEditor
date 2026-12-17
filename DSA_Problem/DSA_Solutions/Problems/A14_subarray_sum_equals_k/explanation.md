# A14 · Subarray Sum Equals K

## A. Problem Information
- **ID:** A14
- **Title:** Subarray Sum Equals K
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/subarray-sum-equals-k/
- **Topic(s):** Arrays and Hashing, Prefix Sum
- **Pattern:** P04 · Prefix Sum + Hash Map
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `Seed map {0:1}; at each index add map[prefix-K] to the count, then record prefix. For longest, store the FIRST index only.`
- **Hint / What You Learn:** `Prefix sum + hash`
- **Complexity (Excel):** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer array `nums` (which may contain negative numbers and zeros) and an integer `k`, return the total number of contiguous subarrays whose sum equals `k`.

- **Input:** `vector<int>& nums` (`1 <= nums.length <= 2 * 10^4`, `-1000 <= nums[i] <= 1000`), `int k` (`-10^7 <= k <= 10^7`).
- **Output:** `int` — count of subarrays with sum `k`.
- **Key Observation:** Because `nums[i]` can be negative, sliding window does **not** work (expanding or shrinking the window does not monotonically increase or decrease the sum).

## D. Intuition
Let $P[i] = \sum_{t=0}^{i-1} \text{nums}[t]$ be the prefix sum before index $i$, with $P[0] = 0$. The sum of subarray `nums[l..r]` is $P[r+1] - P[l]$. We want:
$$P[r+1] - P[l] = k \iff P[l] = P[r+1] - k$$
So as we scan left to right maintaining the running prefix sum `prefix`, we simply ask: *"How many earlier prefix sums equal `prefix - k`?"* A hash map storing `prefix_sum -> frequency` answers this in $O(1)$ expected time.

## E. Optimal Approach
1. Initialize `unordered_map<long long, int> prefixCount` and seed `prefixCount[0] = 1` (representing the empty prefix before index 0).
2. Initialize `prefix = 0` and `totalSubarrays = 0`.
3. For each `x` in `nums`:
   - `prefix += x`.
   - If `prefix - k` exists in `prefixCount`, add `prefixCount[prefix - k]` to `totalSubarrays`.
   - Increment `prefixCount[prefix]`.
4. Return `totalSubarrays`.

## F. C++ Solution
Uses `long long` for `prefix` to guard against overflow and `find()` before incrementing `prefixCount[prefix]` so we don't accidentally count the current prefix when `k == 0`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A14_subarray_sum_equals_k/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ average — one pass over `nums` with $O(1)$ expected hash map lookup and update per element.
- **Auxiliary Space Complexity:** $O(n)$ — in the worst case, all $n + 1$ prefix sums are distinct.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
Input: `nums = [1, 2, 3], k = 3`
- Initial: `prefixCount = {0: 1}`, `prefix = 0`, `total = 0`
- `x = 1`: `prefix = 1`. Look up `1 - 3 = -2` (not found). `prefixCount[1] = 1`.
- `x = 2`: `prefix = 3`. Look up `3 - 3 = 0` (found `1`!). `total = 1`. `prefixCount[3] = 1`.
- `x = 3`: `prefix = 6`. Look up `6 - 3 = 3` (found `1`!). `total = 2`. `prefixCount[6] = 1`.

Output: `2` (`[1, 2]` and `[3]`).

## I. Edge Cases
- **`k = 0`:** Querying `prefix - 0` before inserting `prefix` ensures a subarray isn't paired with itself (empty subarray).
- **Negative numbers and zeros (e.g., `[1, -1, 0], k = 0`):** Multiple prefix sums can equal `0`, and `prefixCount` accurately counts all valid start indices.
- **Subarray starting at index 0:** Handled by seeding `prefixCount[0] = 1`.

## J. Correctness Explanation
At step $r$ (0-indexed), `prefix` equals $P[r+1]$, and `prefixCount` contains the exact frequencies of $P[0], P[1], \dots, P[r]$. Therefore, `prefixCount[P[r+1] - k]` equals the number of indices $l \in [0, r]$ such that $\sum_{t=l}^{r} \text{nums}[t] = k$. Summing over all $r \in [0, n-1]$ counts every valid $(l, r)$ pair exactly once.

## K. Additional Learning Information
- **Key Takeaway:** Prefix Sum + Hash Map is the standard $O(n)$ tool for subarray sum problems when negative numbers break sliding window monotonicity.
- **Common Mistakes:**
  - Trying to use two pointers / sliding window when `nums` has negatives.
  - Forgetting to seed `prefixCount[0] = 1`.
  - Inserting `prefixCount[prefix]` *before* querying `prefix - k` (breaks `k = 0`).
- **Interview Tips:** Contrast this with sliding window (which works in $O(1)$ space only when all elements are non-negative).
- **Related Concepts:** Two Sum (A03), Contiguous Array (A15), Subarray Sums Divisible by K (A16).
