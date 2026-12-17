# L07 · Rotting Oranges

## A. Problem Information
- **ID:** L07
- **Title:** Rotting Oranges
- **Platform:** LeetCode (994)
- **URL:** https://leetcode.com/problems/rotting-oranges/
- **Topic(s):** Graph, BFS, Matrix
- **Pattern:** P143 · Multi-Source BFS
- **Difficulty:** Medium (Excel Level: Medium)

---

## B. Original Information from Excel
- **Approach:** Push ALL sources at distance 0, then run a single BFS.
- **Hint / What You Learn:** Multi-source BFS
- **Expected Complexity:** O(V+E)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an $m \times n$ grid where:
- `0` = empty cell,
- `1` = fresh orange,
- `2` = rotten orange.

Every minute, any fresh orange that is 4-directionally adjacent to a rotten orange becomes rotten. Return the **minimum number of minutes** until no fresh orange remains, or `-1` if impossible.

**Constraints (LeetCode 994):**
- $1 \le m, n \le 10$
- `grid[i][j]` is `0`, `1`, or `2`.

---

## D. Intuition
Multiple rotten oranges rot adjacent fresh oranges **simultaneously** starting at minute `0`. Running a separate BFS from each rotten orange would be redundant; instead, **Multi-Source BFS** seeds the queue with **all** initially rotten oranges at distance `0` and expands level by level. Each BFS level corresponds to `1` elapsed minute.

---

## E. Optimal Approach
1. Scan the grid:
   - Push every `(r, c)` with `grid[r][c] == 2` into `queue<pair<int, int>> q`.
   - Count `fresh` cells (`grid[r][c] == 1`).
2. If `fresh == 0`, return `0` immediately.
3. Initialize `minutes = 0`. While `!q.empty() && fresh > 0`:
   - Increment `minutes`.
   - Process `levelSize = q.size()` cells from the current minute:
     - For each 4-directional neighbor `(nr, nc)` that is in-bounds and `grid[nr][nc] == 1`:
       - Mark `grid[nr][nc] = 2`, decrement `fresh`, and push `(nr, nc)`.
4. Return `fresh == 0 ? minutes : -1`.

---

## F. C++ Solution
Implemented in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L07_rotting_oranges/solution.cpp).
Uses Multi-Source BFS with level-order minute tracking and early termination once `fresh == 0`.

---

## G. Complexity Analysis
- **Time Complexity:** $O(m \cdot n)$ — initial grid scan is $O(m \cdot n)$, and each cell is enqueued and processed at most once.
- **Auxiliary Space:** $O(m \cdot n)$ — worst-case queue size when most cells are rotten/fresh.
- **Total Space:** $O(m \cdot n)$.

---

## H. Dry Run
`grid = [[2,1,1],[1,1,0],[0,1,1]]`:
1. Initial: `q = [(0,0)]`, `fresh = 6`, `minutes = 0`.
2. Minute 1: `(0,0)` rots `(0,1)` and `(1,0)`. `fresh = 4`.
3. Minute 2: `(0,1),(1,0)` rot `(0,2)` and `(1,1)`. `fresh = 2`.
4. Minute 3: `(0,2),(1,1)` rot `(2,1)`. `fresh = 1`.
5. Minute 4: `(2,1)` rots `(2,2)`. `fresh = 0`.
6. Loop exits (`fresh == 0`), return `4`.

---

## I. Edge Cases
- **No fresh oranges initially (`fresh == 0`):** Returns `0` (even if there are no rotten oranges either).
- **Unreachable fresh orange (surrounded by `0`s):** `q` empties with `fresh > 0`, returns `-1`.
- **Multiple initial rotten oranges:** All start at minute `0` in `q`.

---

## J. Correctness Explanation
By Multi-Source BFS level-order invariant, at the start of iteration `t` (`minutes == t`), `q` contains all oranges that became rotten at exactly minute `t`, and `grid[r][c] == 2` for all oranges that rotted at time `<= t`. Stopping as soon as `fresh == 0` guarantees we do not count an extra trailing empty-expansion minute, and returning `-1` when `fresh > 0` after the queue empties correctly detects unreachable fresh oranges.

---

## K. Additional Learning Information
- **Key Takeaway:** Whenever multiple sources spread simultaneously at unit speed, push all sources into the BFS queue at distance `0`.
- **Pattern:** P143 · Multi-Source BFS.
- **Common Mistakes:**
  - Off-by-one on `minutes` (incrementing `minutes` on the final wave when no new oranges were rotted; guarded here by `while (!q.empty() && fresh > 0)`).
  - Returning `-1` when `grid` has no rotten oranges AND no fresh oranges (should return `0`).
- **Interview Tips:** Explain why `fresh == 0` in the `while` condition avoids the classic off-by-one bug in level-order BFS.
- **Related Concepts:** 01 Matrix (LeetCode 542), Walls and Gates (LeetCode 286), Shortest Path in Binary Matrix (LeetCode 1091).
