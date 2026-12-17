# M30 · Palindrome Partitioning II

## A. Problem Information
- **ID:** M30
- **Title:** Palindrome Partitioning II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/palindrome-partitioning-ii/
- **Topic(s):** Dynamic Programming, Strings
- **Pattern:** P160 · Partition DP, P161 · DP on Strings
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** dp[i] = best over j<i of dp[j] + cost(j..i).
- **What You Learn (Hint/Learning):** Precompute palindromes
- **Complexity:** O(n^2)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given a string `s`, partition `s` such that every substring of the partition is a palindrome. Return the minimum number of cuts needed.
- **Input / Output:** A string `s` of length $n$; output is an integer representing the minimum cuts.
- **Constraints:** $1 \le n \le 2000$; `s` consists of lowercase English letters only.
- **Key Observations:**
  - A single character is always a palindrome, so at most $n - 1$ cuts are ever needed.
  - If `s[0..r]` itself is a palindrome, `0` cuts are needed for that prefix.
  - Checking whether `s[l..r]` is a palindrome naively inside the DP loop would cost $O(n^3)$ total. We must either precompute an $O(n^2)$ palindrome table or expand around centers.

## D. Intuition
Let `dp[i]` be the minimum cuts needed to partition the prefix `s[0..i-1]`. If a substring `s[l..r]` is a palindrome, then we can partition `s[0..r]` by taking the optimal partition of `s[0..l-1]` and adding 1 cut before `s[l..r]`: `dp[r + 1] = min(dp[r + 1], dp[l] + 1)`.
By setting `dp[0] = -1`, if `l == 0` (meaning the entire prefix `s[0..r]` is a palindrome), `dp[0] + 1 = 0` cuts!
Instead of storing an $O(n^2)$ boolean table `isPal[l][r]`, we can expand around every possible palindrome center `center` from `0` to `n - 1` (for both odd and even lengths). Every time we find a valid palindrome `s[l..r]`, we immediately update `dp[r + 1]`.

## E. Optimal Approach
1. Initialize `dp[i] = i - 1` for $0 \le i \le n$ (`dp[0] = -1`, `dp[1] = 0`, ..., `dp[n] = n - 1`).
2. Iterate `center` from `0` to `n - 1`:
   - Expand odd-length palindromes: `l = center, r = center` while `l >= 0 && r < n && s[l] == s[r]`:
     - Update `dp[r + 1] = min(dp[r + 1], dp[l] + 1)`.
   - Expand even-length palindromes: `l = center, r = center + 1` while `l >= 0 && r < n && s[l] == s[r]`:
     - Update `dp[r + 1] = min(dp[r + 1], dp[l] + 1)`.
3. Return `dp[n]`.

**Trade-off:** Expanding around centers achieves $O(n)$ space instead of $O(n^2)$ space for a precomputed `isPal` table, while maintaining $O(n^2)$ time. Note that updating `dp[r + 1]` in increasing order of `center` works because when we process `center`, any `l <= center` has `dp[l]` already finalized (since all palindromes ending at or before `l - 1` have centers $\le l - 1 < \text{center}$).

## F. C++ Solution
Uses center-expansion integrated with 1D partition DP for $O(n^2)$ time and $O(n)$ space.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M30_palindrome_partitioning_ii/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n^2)$ — there are $2n - 1$ centers, each expanding at most $n / 2$ steps.
- **Auxiliary Space Complexity:** $O(n)$ — only the `dp` array of size $n + 1$ is allocated.
- **Total Space Complexity:** $O(n)$ including input string.

## H. Dry Run
Input: `s = "aab"` ($n = 3$).
Initially `dp = [-1, 0, 1, 2]`.
- `center = 0`:
  - Odd `l=0, r=0` (`"a"`): `dp[1] = min(0, dp[0] + 1) = 0`.
  - Even `l=0, r=1` (`"aa"`): `dp[2] = min(1, dp[0] + 1) = 0`.
- `center = 1`:
  - Odd `l=1, r=1` (`"a"`): `dp[2] = min(0, dp[1] + 1) = 0`.
  - Even `l=1, r=2` (`'a' != 'b'`): stops.
- `center = 2`:
  - Odd `l=2, r=2` (`"b"`): `dp[3] = min(2, dp[2] + 1) = 1`.
  - Even `l=2, r=3` (`r == n`): stops.

Result: `dp[3] = 1` (`"aa" | "b"`).

## I. Edge Cases
- Single character (`n = 1`): Returns `0`.
- Entire string is a palindrome (e.g., `"aba"`): `dp[0] = -1` ensures `dp[n] = 0`.
- All distinct characters (e.g., `"abc"`): Returns `n - 1 = 2`.
- All identical characters (e.g., `"aaaa"`): Returns `0`.

## J. Correctness Explanation
**Invariant:** When processing `center`, `dp[0..center]` are already optimal. Why? Any palindrome `s[l..r]` ending at `r < center` has midpoint $\frac{l + r}{2} \le r < \text{center}$, so its center was already processed in an earlier iteration. Therefore, `dp[l]` used in `dp[r + 1] = min(dp[r + 1], dp[l] + 1)` is guaranteed to be finalized and optimal because `l <= center`.

## K. Additional Learning Information
- **Key Takeaway:** Integrating palindrome center expansion directly with 1D partition DP eliminates the $O(n^2)$ boolean table while keeping $O(n^2)$ time.
- **Pattern:** P160 · Partition DP + Expand Around Center.
- **Common Mistakes:**
  - Forgetting `dp[0] = -1` (which avoids special-casing `l == 0` when the whole prefix is a palindrome).
  - Running an $O(n)$ palindrome check inside the DP loop, degrading time to $O(n^3)$ and risking TLE for $n = 2000$.
- **Interview Tips:** Mention both the $O(n^2)$ space precomputation approach and the $O(n)$ space center-expansion optimization.
- **Related Concepts:** Palindrome Partitioning I (LC 131), Palindromic Substrings (LC 647), Longest Palindromic Substring (LC 5).
