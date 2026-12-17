# E17 · Word Search II

## A. Problem Information
- **ID:** E17
- **Title:** Word Search II
- **Platform:** LeetCode (Problem 212)
- **URL:** https://leetcode.com/problems/word-search-ii/
- **Topic(s):** Strings, Trie, Backtracking, Matrix
- **Pattern:** P56 · Trie, P86 · Grid Backtracking
- **Difficulty:** Hard (Level: Advanced)

## B. Original Information from Excel
- **Approach:** Nodes with children + end flag; insert/search/prefix in O(length); prune DFS with the trie.
- **Hint / What You Learn:** Trie-pruned backtracking
- **Complexity:** `O(L) per operation`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an $m \times n$ `board` of characters and a list of strings `words`, return all words from `words` that can be formed by sequentially adjacent cells (horizontally or vertically), without reusing the same cell within a single word.

- **Constraints:** $1 \le m, n \le 12$, $1 \le \text{words.length} \le 3 \times 10^4$, $1 \le |\text{words}[i]| \le 10$, lowercase English letters, all strings in `words` are unique.

## D. Intuition
Running a separate grid DFS for each of the $3 \times 10^4$ words would repeat the same prefix walks thousands of times. Instead, we insert all `words` into a **Trie** and run a single grid DFS from each cell `(r, c)`, advancing simultaneously in the grid and in the Trie. Whenever a Trie transition does not exist—or when all words in a Trie subtree have already been found—we prune that entire search branch immediately.

## E. Optimal Approach
1. **Build Trie with Subtree Counts:**
   - Use an arena `vector<Node> nodes(1)`. Each `Node` stores `array<int, 26> next`, `int wordIdx = -1`, and `int remWords = 0` (number of unfound words in this subtree).
   - Insert every `words[idx]`, incrementing `remWords` along its path and setting `wordIdx = idx` at the end node.
2. **Trie-Pruned Grid DFS (`dfs(r, c, nodeIdx)`):**
   - Check `nxt = nodes[nodeIdx].next[board[r][c] - 'a']`. If `nxt == -1 || nodes[nxt].remWords == 0`, return `0` immediately.
   - If `nodes[nxt].wordIdx != -1`, add `words[nodes[nxt].wordIdx]` to `result`, set `nodes[nxt].wordIdx = -1` (deduplication), and set `found = 1`.
   - Mark `board[r][c] = '#'` in-place, recurse on up to 4 unvisited neighbors, and stop early if `nodes[nxt].remWords - found == 0`.
   - Restore `board[r][c]`, decrement `nodes[nxt].remWords -= found`, and return `found`.
3. **Iterate Starting Cells:** Launch `dfs(r, c, 0)` from each cell `(r, c)`, stopping early if `nodes[0].remWords == 0`.

## F. C++ Solution
Arena-based Trie with `remWords` subtree pruning and in-place `'#'` visited marking on `board`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E17_word_search_ii/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(\sum |\text{words}[i]| + M \cdot N \cdot 3^{L-1})$ worst-case, where $L \le 10$ is the maximum word length (at most 3 choices after the first step). Subtree `remWords` pruning makes practical runtime dramatically faster by eliminating exhausted branches.
- **Auxiliary Space Complexity:** $O(\sum |\text{words}[i]|)$ for the Trie + $O(L)$ recursion stack.
- **Total Space Complexity:** $O(\sum |\text{words}[i]| + \text{output})$.

## H. Dry Run
Board: `[['o','a'],['e','t']]`, `words = ["oath", "eat", "oa"]`.
- Trie has `"oa"` (`wordIdx = 2, remWords = 1`), `"oath"` (`wordIdx = 0`), `"eat"` (`wordIdx = 1`).
- Starting at `(0, 0) = 'o'`: moves to `'o'` node (`remWords = 2`), neighbors `(0, 1) = 'a'` -> finds `"oa"`, marks `wordIdx = -1`, `remWords` decrements by `1`. No `'t'` neighbor -> backtracks.
- Starting at `(1, 0) = 'e'`: `'e' -> 'a' -> 't'` finds `"eat"`.
- Output: `["oa", "eat"]`.

## I. Edge Cases
- No words found: returns empty vector `{}`.
- Multiple paths forming the same word on the board: `nodes[nxt].wordIdx = -1` ensures each word is added to `result` at most once.
- All words found early: `nodes[0].remWords == 0` exits the outer grid loop immediately.

## J. Correctness Explanation
Every valid simple path on `board` of length $\le L$ starting at `(r, c)` is explored unless its prefix does not exist in the Trie or `remWords == 0` (meaning every word with that prefix has already been collected into `result`). Marking `board[r][c] = '#'` enforces that no cell is used twice in the same word, and restoring it on backtrack keeps other paths intact.

## K. Additional Learning Information
- **Key Takeaway:** Combining a Trie with `remWords` subtree pruning turns multi-word grid search from $O(W \cdot M \cdot N \cdot 3^{L-1})$ into a single shared DFS.
- **Pattern:** P56 · Trie + P86 · Grid Backtracking.
- **Common Mistakes:**
  - Not deduplicating words found via multiple board paths.
  - Omitting subtree pruning (`remWords`), causing TLE when `words` has $3 \times 10^4$ entries sharing long prefixes.
- **Interview Tips:** Highlight why `remWords` pruning is critical for large dictionaries on small grids.
