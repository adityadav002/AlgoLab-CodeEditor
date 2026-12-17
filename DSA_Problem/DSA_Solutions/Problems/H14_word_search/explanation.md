# H14 · Word Search

## A. Problem Information
- **ID:** H14 (Numeric ID: 159)
- **Title:** Word Search
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/word-search/
- **Topic(s):** Recursion, Backtracking, Matrix / Grid
- **Pattern:** P86 · Grid Backtracking
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** DFS with mark/unmark visited; restore the grid after returning.
- **What You Learn (Hint / Learning):** Mark/unmark
- **Complexity:** O(mn * 4^L)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an `m x n` grid of characters `board` and a string `word`, return `true` if `word` exists in the grid. The word can be constructed from letters of sequentially adjacent cells (horizontally or vertically neighboring). The same letter cell may not be used more than once.

- **Input:** `vector<vector<char>>& board` (`1 <= m, n <= 6`), `string word` (`1 <= word.length <= 15`).
- **Output:** `bool` indicating whether `word` can be formed.
- **Key Observations:**
  - Each cell can be visited at most once per path, but different paths (after backtracking) must be able to reuse the cell.
  - Modifying `board[r][c]` in-place to a sentinel `'#'` and restoring it on return avoids allocating a separate `visited` matrix.
  - Pruning by character frequency and reversing `word` if its last character is rarer than its first character dramatically speeds up adversarial test cases.

---

## D. Intuition
For every cell `(r, c)` matching `word[0]`, launch a 4-directional DFS. At step `idx`, if `(r, c)` is out of bounds or `board[r][c] != word[idx]`, return `false`. Otherwise, temporarily mark `board[r][c] = '#'`, recursively search the 4 neighbors for `idx + 1`, and restore `board[r][c]` to its original character before returning.

---

## E. Optimal Approach
1. **Early Feasibility Checks:**
   - If `word.size() > m * n`, return `false`.
   - Count character frequencies in `board`; if `word` requires more of any character than `board` has, return `false`.
   - Count occurrences of `word.front()` and `word.back()` in `board`; if `word.back()` is rarer, reverse `word` to minimize starting branches.
2. **Grid DFS:**
   - For each cell `(r, c)` where `board[r][c] == word[0]`, call `dfs(board, word, r, c, 0)`.
   - Inside `dfs`:
     - If `idx == word.size()`, return `true`.
     - Check bounds and `board[r][c] == word[idx]`.
     - Save `board[r][c]`, set `board[r][c] = '#'`, try all 4 directions for `idx + 1`.
     - Restore `board[r][c]` and return `true` if any direction succeeded, else `false`.

---

## F. C++ Solution
Uses in-place grid marking/restoring (`'#'`) with character-frequency pruning and rarest-end word reversal.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H14_word_search/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(m \cdot n \cdot 3^L)$ (often written $O(m \cdot n \cdot 4^L)$), where $L = \text{word.length()}$. After the first step (4 directions), each subsequent step has at most 3 unvisited neighbors because it cannot immediately return to the cell it came from.
- **Auxiliary Space:** $O(L)$ for the recursion call stack (the grid is modified in-place and restored, plus $O(1)$ for the 128-entry ASCII frequency array).
- **Total Space:** $O(m \cdot n + L)$ including the input board.

---

## H. Dry Run
Input: `board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]]`, `word = "ABCCED"`

1. Frequency check passes; `'A'` appears twice, `'D'` appears once -> reverse `word` to `"DECCBA"`.
2. Scan board for `'D'` -> found at `(2, 1)`:
   - `(2,1) 'D'` -> mark `'#'`, check neighbors for `'E'`:
     - `(2,2) 'E'` -> mark `'#'`, check neighbors for `'C'`:
       - `(1,2) 'C'` -> mark `'#'`, check neighbors for `'C'`:
         - `(0,2) 'C'` -> mark `'#'`, check neighbors for `'B'`:
           - `(0,1) 'B'` -> mark `'#'`, check neighbors for `'A'`:
             - `(0,0) 'A'` -> mark `'#'`, `idx == 6` -> returns `true`!
3. Restores cells on the way back and returns `true`.

---

## I. Edge Cases
- `1 x 1` board `[["a"]]`, `word = "a"`: `idx == 0` matches, recurses to `(r+dr, c+dc)` with `idx = 1 == word.size()`, immediately returns `true` before bounds check! (Important: `if (idx == word.size()) return true;` must come *before* the out-of-bounds check.)
- `word.size() > m * n`: Returns `false` immediately.
- Word requires more copies of a letter than exist on the board: Caught by frequency pruning in $O(m \cdot n)$.

---

## J. Correctness Explanation
- **Simple Path Guarantee:** Setting `board[r][c] = '#'` while `(r, c)` is on the active recursion stack prevents any cell from being visited twice in the same path (since `word` only contains English letters, never `'#'`).
- **State Restoration:** Restoring `board[r][c] = saved` before returning ensures the board is completely unchanged for subsequent branches and callers.

---

## K. Additional Learning Information
- **Key Takeaway:** Mark in-place with a sentinel (`'#'`) and restore on backtrack to achieve $O(L)$ auxiliary space; check `idx == word.size()` before bounds checks so `1 x 1` grids work cleanly.
- **Pattern:** P86 · Grid Backtracking.
- **Common Mistakes:**
  - Checking bounds before `idx == word.size()`, which fails on a `1 x 1` board when `word.size() == 1`.
  - Forgetting to restore `board[r][c]` when `dfs` returns `false`.
- **Interview Tips:** Mentioning the frequency check and reversing `word` when the tail is rarer than the head shows strong optimization awareness for backtracking on grids.
- **Related Concepts:** Word Search II (LeetCode 212 — Trie + Grid Backtracking).
