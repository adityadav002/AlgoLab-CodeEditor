# A15 · Contiguous Array

## A. Problem Information
- **ID:** A15
- **Title:** Contiguous Array
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/contiguous-array/
- **Topic(s):** Arrays and Hashing, Prefix Sum
- **Pattern:** P04 · Prefix Sum + Hash Map
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `Seed map {0:1}; at each index add map[prefix-K] to the count, then record prefix. For longest, store the FIRST index only.`
- **Hint / What You Learn:** `Map 0 to -1`
- **Complexity (Excel):** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a binary array `nums` containing only `0`s and `1`s, return the maximum length of a contiguous subarray with an equal number of `0`s and `1`s.

- **Input:** `vector<int>& nums` (`1 <= nums.length <= 10^5`, `nums[i]` is `0` or `1`).
- **Output:** `int` — maximum length of a balanced contiguous subarray.
- **Key Observation:** Replacing every `0` with `-1` transforms "equal number of `0`s and `1`s" into "subarray sum equals `0`".

## D. Intuition
With `0` mapped to `-1`, a running sum `balance` increases by `1` on a `1` and decreases by `1` on a `0`. If `balance` at index `i` equals `balance` at an earlier index `j`, the net change between `j + 1` and `i` is `0`, meaning `nums[j+1..i]` has equally many `0`s and `1`s. To **maximize** the length `i - j`, we only ever need to remember the **earliest** index `j` where each `balance` occurred.

## E. Optimal Approach
1. Initialize `unordered_map<int, int> firstIndex` with `firstIndex[0] = -1` (representing balance `0` before index `0`).
2. Initialize `balance = 0`, `maxLen = 0`.
3. For `i = 0 .. n - 1`:
   - Add `+1` if `nums[i] == 1`, else `-1`.
   - If `balance` is already in `firstIndex` at index `j`, update `maxLen = max(maxLen, i - j)`.
   - Otherwise, record `firstIndex[balance] = i`.
4. Return `maxLen`.

## F. C++ Solution
Uses `firstIndex` storing the earliest index of each prefix balance. Note that since `balance` is bounded in `[-n, n]`, a flat `vector<int>` of size `2*n + 1` initialized to `-2` could even replace the hash map, though `unordered_map` is clean and $O(n)$ expected.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A15_contiguous_array/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ average — single pass with $O(1)$ expected hash map lookup/insert.
- **Auxiliary Space Complexity:** $O(n)$ — at most $n + 1$ distinct `balance` values stored in `firstIndex`.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
Input: `nums = [0, 1, 0]`
- Initial: `firstIndex = {0: -1}`, `balance = 0`, `maxLen = 0`
- `i = 0` (`0`): `balance = -1`. Not in map $\rightarrow$ `firstIndex[-1] = 0`.
- `i = 1` (`1`): `balance = 0`. Found `0` at `-1` $\rightarrow$ `maxLen = max(0, 1 - (-1)) = 2`.
- `i = 2` (`0`): `balance = -1`. Found `-1` at `0` $\rightarrow$ `maxLen = max(2, 2 - 0) = 2`.

Output: `2`.

## I. Edge Cases
- **Single element `[0]` or `[1]`:** Returns `0`.
- **All same `[1, 1, 1]`:** No repeated balance, returns `0`.
- **Whole array balanced `[0, 1, 0, 1]`:** `balance` returns to `0` at `i = 3`, `3 - (-1) = 4`.

## J. Correctness Explanation
Let $B(i) = \sum_{t=0}^{i} (2 \cdot \text{nums}[t] - 1)$ with $B(-1) = 0$. A subarray $[j+1, i]$ has equal `0`s and `1`s iff $B(i) - B(j) = 0 \iff B(i) = B(j)$. Storing the minimum $j$ for each seen value $B(j)$ guarantees that when $B(i)$ is seen again, $i - j$ is the longest balanced subarray ending at $i$.

## K. Additional Learning Information
- **Key Takeaway:** Transform "equal counts of two things" into "sum equals 0" by mapping them to `+1` and `-1`, and store only the *first* index when maximizing length.
- **Common Mistakes:**
  - Overwriting `firstIndex[balance]` on subsequent occurrences (loses the longest subarray).
  - Initializing `firstIndex[0] = 0` instead of `-1` (off-by-one for subarrays starting at index 0).
- **Interview Tips:** Mention the $O(n)$ array optimization (`vector<int> first(2*n + 1, -2)`) if the interviewer asks to avoid hash collisions.
- **Related Concepts:** Subarray Sum Equals K (A14), Longest Subarray with Sum K.
