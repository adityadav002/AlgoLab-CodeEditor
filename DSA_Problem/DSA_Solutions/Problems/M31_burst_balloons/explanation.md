# M31 · Burst Balloons

## A. Problem Information
- **ID:** M31
- **Title:** Burst Balloons
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/burst-balloons/
- **Topic(s):** Dynamic Programming, Interval DP
- **Pattern:** P159 · Interval DP (Matrix Chain etc.)
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** dp[l][r] over increasing lengths with a split point k between l and r.
- **What You Learn (Hint/Learning):** Think "last to burst"
- **Complexity:** O(n^3)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given `n` balloons indexed `0` to `n - 1` with numbers `nums[i]`, bursting balloon `i` earns `nums[i - 1] * nums[i] * nums[i + 1]` coins (out-of-bounds indices are treated as having value `1`). Find the maximum coins you can collect by bursting all balloons wisely.
- **Input / Output:** `vector<int>& nums` of length $n$; output is an `int` (maximum coins).
- **Constraints:** $1 \le n \le 300$; $0 \le \text{nums}[i] \le 100$.
- **Key Observations:**
  - If we think about which balloon to burst **first**, the remaining subproblems `(0..k-1)` and `(k+1..n-1)` become coupled because `k - 1` and `k + 1` become adjacent.
  - If we instead think about which balloon `k` to burst **last** in an open interval `(l, r)`, then when `k` is burst, all other balloons in `(l, r)` are already gone, so its neighbors are guaranteed to be `l` and `r`!
  - Max possible answer: $300 \times 100^3 \approx 3 \times 10^8$, which fits comfortably in a 32-bit signed `int`.

## D. Intuition
Pad `nums` with `1` on both ends so `vals[0] = 1` and `vals[n + 1] = 1`. Define `dp[l][r]` as the maximum coins obtainable by bursting all balloons strictly inside the open interval `(l, r)` (leaving `vals[l]` and `vals[r]` intact).
When we pick `k` ($l < k < r$) to be the **last** balloon burst in `(l, r)`:
- Everything in `(l, k)` has already been burst (optimal coins = `dp[l][k]`).
- Everything in `(k, r)` has already been burst (optimal coins = `dp[k][r]`).
- Now only `l`, `k`, `r` remain adjacent, so bursting `k` yields `vals[l] * vals[k] * vals[r]`.
The two subproblems `(l, k)` and `(k, r)` are completely independent!

## E. Optimal Approach
1. Build `vals` of size `m = n + 2` with `vals[0] = vals[n + 1] = 1` and `vals[1..n] = nums[0..n-1]`.
2. Create `dp[m][m]` initialized to `0`.
3. Iterate interval length `len = r - l` from `2` to `m - 1`:
   - For each `l` from `0` to `m - 1 - len`, let `r = l + len`.
   - For each split `k` from `l + 1` to `r - 1`:
     - `dp[l][r] = max(dp[l][r], dp[l][k] + dp[k][r] + vals[l] * vals[k] * vals[r])`.
4. Return `dp[0][m - 1]`.

## F. C++ Solution
Bottom-up Interval DP iterating by increasing interval length `len = r - l`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M31_burst_balloons/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n^3)$ — three nested loops (`len`, `l`, `k`), approximately $\frac{n^3}{6}$ operations; for $n = 300$, $\approx 4.5 \times 10^6$ operations.
- **Auxiliary Space Complexity:** $O(n^2)$ — for the `dp` table of size $(n+2) \times (n+2)$.
- **Total Space Complexity:** $O(n^2)$.

## H. Dry Run
Input: `nums = [3, 1, 5, 8]`.
`vals = [1, 3, 1, 5, 8, 1]`, $m = 6$.
- `len = 2`:
  - `dp[0][2] = 1*3*1 = 3` (burst `3`)
  - `dp[1][3] = 3*1*5 = 15` (burst `1`)
  - `dp[2][4] = 1*5*8 = 40` (burst `5`)
  - `dp[3][5] = 5*8*1 = 40` (burst `8`)
- `len = 3`:
  - `dp[0][3]`: `k=1` → `0 + 15 + 1*3*5 = 30`; `k=2` → `3 + 0 + 1*1*5 = 8` → `30`
  - `dp[1][4]`: `k=2` → `0 + 40 + 3*1*8 = 64`; `k=3` → `15 + 0 + 3*5*8 = 135` → `135`
  - `dp[2][5]`: `k=3` → `0 + 40 + 1*5*1 = 45`; `k=4` → `40 + 0 + 1*8*1 = 48` → `48`
- `len = 4`:
  - `dp[0][4]`: best is `k=3` (`5` last) → `dp[0][3] + dp[3][4] + 1*5*8 = 30 + 0 + 40 = 70`? Wait: `k=1` gives `0 + 135 + 1*3*8 = 159`. So `dp[0][4] = 159`.
  - `dp[1][5]`: best is `k=4` (`8` last) → `dp[1][4] + dp[4][5] + 3*8*1 = 135 + 0 + 24 = 159`.
- `len = 5`:
  - `dp[0][5]`: `k=4` (`8` last) → `dp[0][4] + dp[4][5] + 1*8*1 = 159 + 0 + 8 = 167`.

Result: `dp[0][5] = 167`.

## I. Edge Cases
- Single balloon `nums = [5]`: `vals = [1, 5, 1]`, `dp[0][2] = 1 * 5 * 1 = 5`.
- Balloons with value `0`: Bursting a `0` balloon gives `0` coins, which is handled naturally by the recurrence (bursting it earlier removes it so nonzero neighbors can multiply).

## J. Correctness Explanation
**Invariant:** When computing `dp[l][r]` for interval length `len`, all shorter intervals `(l, k)` and `(k, r)` already have their exact optimal values computed. Because `k` is the last balloon burst in `(l, r)`, `vals[l]` and `vals[r]` are its exact neighbors when it bursts, decoupling `(l, k)` and `(k, r)` into independent subproblems.

## K. Additional Learning Information
- **Key Takeaway:** Reversing the decision order ("which is last?" instead of "which is first?") is the standard trick to decouple subproblems in Interval DP.
- **Pattern:** P159 · Interval DP.
- **Common Mistakes:**
  - Thinking "first to burst", which creates non-independent subproblems.
  - Using closed intervals `[l, r]` instead of open intervals `(l, r)`, which makes boundary handling error-prone.
- **Interview Tips:** Explain *why* "first to burst" fails before introducing "last to burst" with padded boundaries `1`.
- **Related Concepts:** Matrix Chain Multiplication, Minimum Cost to Cut a Stick (LC 1547), Strange Printer (LC 664).
