# A12 · Longest Consecutive Sequence

## A. Problem Information
- **ID:** A12
- **Title:** Longest Consecutive Sequence
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/longest-consecutive-sequence/
- **Topic(s):** Arrays and Hashing
- **Pattern:** P01 · Hash Map / Set
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `Store seen values (or value->index) as you scan; look up the needed complement BEFORE inserting the current element.`
- **Hint / What You Learn:** `Start only at sequence heads`
- **Complexity (Excel):** `O(n) time, O(n) space`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an unsorted array of integers `nums`, return the length of the longest consecutive elements sequence (values $x, x+1, x+2, \dots$) in $O(n)$ time.

- **Input:** `vector<int>& nums` (`0 <= nums.length <= 10^5`, `-10^9 <= nums[i] <= 10^9`).
- **Output:** `int` — length of the longest consecutive sequence.
- **Key Observation:** Sorting takes $O(n \log n)$, which violates the $O(n)$ constraint. Inserting all numbers into a hash set gives $O(1)$ membership queries, and we only need to expand a sequence from its minimum element (its *head*).

## D. Intuition
If we naively expand `num + 1, num + 2, ...` for every element in `nums`, we do $O(n^2)$ work on a sequence like `[1, 2, 3, ..., n]`. However, a number `num` can only be the *start* of a maximal consecutive sequence if `num - 1` is **not** in the set. By skipping any `num` that has a predecessor `num - 1`, each maximal consecutive sequence is traversed **exactly once**.

## E. Optimal Approach
1. Insert all elements of `nums` into an `unordered_set<int> seen` (this also deduplicates values).
2. Initialize `longest = 0`.
3. Iterate over each unique `num` in `seen`:
   - If `seen` contains `num - 1`, skip `num` (it is not a sequence head).
   - Otherwise, `num` is a sequence head: increment `current` while `current + 1` exists in `seen`, tracking `length`.
   - Update `longest = max(longest, length)`.
4. Return `longest`.

## F. C++ Solution
Uses `unordered_set<int>` for $O(1)$ average lookups and iterates directly over `seen` (avoiding duplicate work on repeated values in `nums`).

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A12_longest_consecutive_sequence/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ average. Building the set takes $O(n)$ expected time. In the loop, the `while` loop only executes for sequence heads, and each element in `seen` is visited at most twice (once by the outer loop, once by a `while` expansion).
- **Auxiliary Space Complexity:** $O(n)$ to store up to $n$ unique elements in `seen`.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
Input: `nums = [100, 4, 200, 1, 3, 2]`
- `seen = {100, 4, 200, 1, 3, 2}`
- Check `100`: `99` not in `seen` $\rightarrow$ head! `101` not in `seen` $\rightarrow$ `length = 1`, `longest = 1`.
- Check `4`: `3` is in `seen` $\rightarrow$ skip.
- Check `200`: `199` not in `seen` $\rightarrow$ head! `201` not in `seen` $\rightarrow$ `length = 1`, `longest = 1`.
- Check `1`: `0` not in `seen` $\rightarrow$ head! Expand `2, 3, 4` $\rightarrow$ `length = 4`, `longest = 4`.
- Check `3`: `2` is in `seen` $\rightarrow$ skip.
- Check `2`: `1` is in `seen` $\rightarrow$ skip.

Output: `4`.

## I. Edge Cases
- **Empty array `[]`:** `seen` is empty, loop doesn't run, returns `0`.
- **All duplicates `[5, 5, 5]`:** `seen = {5}`, returns `1`.
- **Negative numbers `[-2, -1, 0, 1]`:** Handled naturally without offset issues; watch out for `INT_MIN` if `num - 1` could underflow, though constraints are `[-10^9, 10^9]`.
- **Single element `[42]`:** Returns `1`.

## J. Correctness Explanation
Every maximal consecutive run $[L, R]$ in the input has a unique smallest element $L$ such that $L - 1 \notin \text{seen}$. Conversely, every element $x \in \text{seen}$ with $x - 1 \notin \text{seen}$ is the start of a unique maximal run $[x, x + k - 1]$. Thus, checking all such heads and counting their lengths enumerates every maximal consecutive run exactly once and finds the global maximum.

## K. Additional Learning Information
- **Key Takeaway:** Iterating over a hash set while filtering for "sequence heads" (`num - 1` absent) turns an apparent $O(n^2)$ scan into $O(n)$ amortized work.
- **Common Mistakes:**
  - Iterating over `nums` instead of `seen` when `nums` has many duplicates of a sequence head, which can degrade to $O(n^2)$! Iterating over `seen` prevents this.
  - Sorting the array and forgetting it's $O(n \log n)$.
- **Interview Tips:** Mention Union-Find as an alternative $O(n \alpha(n))$ approach, and explain why iterating over `seen` avoids duplicate-head blowup.
- **Related Concepts:** Union-Find / Disjoint Set Union, Longest Increasing Subsequence.
