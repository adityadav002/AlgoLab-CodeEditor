# M35 · Dungeon Game

## A. Problem Information
- **ID:** M35
- **Title:** Dungeon Game
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/dungeon-game/
- **Topic(s):** Dynamic Programming, Matrix
- **Pattern:** P151 · Grid DP
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** dp[i][j] from top/left neighbours; handle obstacles and borders; sometimes iterate in reverse.
- **What You Learn (Hint/Learning):** Reverse-direction DP
- **Complexity:** O(m*n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** A knight starts at top-left `(0, 0)` and must reach bottom-right `(m - 1, n - 1)` by moving only right or down. Each room `dungeon[i][j]` adds/subtracts health. If health ever drops to `0` or below, the knight dies immediately. Find the minimum initial health needed.
- **Input / Output:** `vector<vector<int>>& dungeon` of size $m \times n$; output is an `int` ($\ge 1$).
- **Constraints:** $1 \le m, n \le 200$; $-1000 \le \text{dungeon}[i][j] \le 1000$.
- **Key Observations:**
  - Forward DP fails because a path's viability depends on **both** the minimum health along the way and the current health (neither dominates the other).
  - Going **backwards** from `(m - 1, n - 1)` to `(0, 0)` eliminates this dependency: we only need to know the minimum health required *upon entering* `(i, j)` to survive the rest of the journey.

## D. Intuition
Let `dp[i][j]` be the minimum health needed upon entering `(i, j)` so the knight can reach `(m - 1, n - 1)` alive.
From `(i, j)`, the knight will move to either `(i + 1, j)` or `(i, j + 1)`, so after applying `dungeon[i][j]`, the knight needs at least `min(dp[i + 1][j], dp[i][j + 1])` health.
Thus, before `dungeon[i][j]` is applied, the knight needs:
$$\text{dp}[i][j] = \max\bigl(1,\; \min(\text{dp}[i + 1][j],\, \text{dp}[i][j + 1]) - \text{dungeon}[i][j]\bigr)$$
The `max(1, ...)` ensures the knight is alive ($\text{HP} \ge 1$) upon entering `(i, j)` even if the room has a large health orb.

## E. Optimal Approach
1. Allocate a 1D array `dp` of size `n + 1` filled with `INT_MAX`, except `dp[n - 1] = 1` (representing the `1` HP needed after surviving `(m - 1, n - 1)`).
2. Iterate `i` from `m - 1` down to `0`:
   - Iterate `j` from `n - 1` down to `0`:
     - `dp[j] = max(1, min(dp[j], dp[j + 1]) - dungeon[i][j])`.
     - Here `dp[j]` before update is `(i + 1, j)` (down) and `dp[j + 1]` after update is `(i, j + 1)` (right).
3. Return `dp[0]`.

## F. C++ Solution
Uses reverse-direction 1D space-optimized Grid DP.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M35_dungeon_game/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(m \cdot n)$ — each cell is visited once in $O(1)$ time.
- **Auxiliary Space Complexity:** $O(n)$ — single 1D array of size $n + 1$.
- **Total Space Complexity:** $O(m \cdot n)$ including the input grid.

## H. Dry Run
Input: `dungeon = [[-2, -3, 3], [-5, -10, 1], [10, 30, -5]]` ($m=3, n=3$).
Init: `dp = [inf, inf, 1, inf]`.
- `i = 2`:
  - `j=2 (-5)`: `min(1, inf) - (-5) = 6` → `dp[2] = 6`
  - `j=1 (30)`: `min(inf, 6) - 30 = -24` → `dp[1] = 1`
  - `j=0 (10)`: `min(inf, 1) - 10 = -9` → `dp[0] = 1`
- `i = 1`:
  - `j=2 (1)`: `min(6, inf) - 1 = 5` → `dp[2] = 5`
  - `j=1 (-10)`: `min(1, 5) - (-10) = 11` → `dp[1] = 11`
  - `j=0 (-5)`: `min(1, 11) - (-5) = 6` → `dp[0] = 6`
- `i = 0`:
  - `j=2 (3)`: `min(5, inf) - 3 = 2` → `dp[2] = 2`
  - `j=1 (-3)`: `min(11, 2) - (-3) = 5` → `dp[1] = 5`
  - `j=0 (-2)`: `min(6, 5) - (-2) = 7` → `dp[0] = 7`

Result: `dp[0] = 7`.

## I. Edge Cases
- `1 x 1` grid with positive value `[[100]]`: Returns `1`.
- `1 x 1` grid with negative value `[[-5]]`: Returns `6`.
- All positive values: Returns `1` everywhere.

## J. Correctness Explanation
**Invariant:** When computing `dp[j]` at row `i`, `dp[j]` holds the exact minimum HP required to survive from `(i + 1, j)` to the end, and `dp[j + 1]` holds the exact minimum HP required to survive from `(i, j + 1)` to the end. Taking `max(1, min(...) - dungeon[i][j])` guarantees both survival upon entering `(i, j)` ($\ge 1$) and survival after leaving `(i, j)` ($\ge$ optimal next-step requirement).

## K. Additional Learning Information
- **Key Takeaway:** Whenever forward DP has coupled state variables (e.g., current HP vs. minimum HP along prefix), check if reversing the DP direction from target to start decouples them.
- **Pattern:** P151 · Grid DP (Reverse Direction).
- **Common Mistakes:**
  - Trying to do forward DP from `(0, 0)` (fails because maximizing current HP might require higher initial HP than another path).
  - Forgetting `max(1, ...)` when a room has a positive orb.
- **Interview Tips:** Explain *why* forward DP lacks optimal substructure here before presenting the backward recurrence.
- **Related Concepts:** Minimum Path Sum (LC 64), Unique Paths II (LC 63).
