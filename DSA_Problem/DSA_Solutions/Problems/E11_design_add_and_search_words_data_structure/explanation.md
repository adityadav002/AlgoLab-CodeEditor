# E11 · Design Add and Search Words Data Structure

## A. Problem Information
- **ID:** E11
- **Title:** Design Add and Search Words Data Structure
- **Platform:** LeetCode (Problem 211)
- **URL:** https://leetcode.com/problems/design-add-and-search-words-data-structure/
- **Topic(s):** Strings, Trie, Backtracking / DFS, Design
- **Pattern:** P56 · Trie, P86 · Grid Backtracking (Wildcard DFS)
- **Difficulty:** Medium (Level: Medium)

## B. Original Information from Excel
- **Approach:** Nodes with children + end flag; insert/search/prefix in O(length); prune DFS with the trie.
- **Hint / What You Learn:** Wildcard DFS
- **Complexity:** `O(L) per operation`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Design a data structure `WordDictionary` that supports:
1. `WordDictionary()`: Initializes the object.
2. `void addWord(string word)`: Adds `word` (lowercase English letters `'a'..'z'`) to the data structure.
3. `bool search(string word)`: Returns `true` if any previously added word matches `word`, where `'.'` can match any single letter `'a'..'z'`.

- **Constraints:** $1 \le |\text{word}| \le 25$, at most $10^4$ calls, and at most 2 `'.'` characters in any `search` query.

## D. Intuition
A standard Trie handles exact character lookups in $O(L)$. When `search` encounters a wildcard `'.'`, we don't know which branch to take, so we branch (DFS) over all existing non-null children of the current Trie node and return `true` as soon as any branch succeeds.

## E. Optimal Approach
1. **Trie Storage:** Use an arena `vector<Node> nodes` with `nodes[0]` as root; each `Node` has `array<int, 26> next` (initialized to `-1`) and `bool isEnd = false`.
2. **`addWord(word)`:** Standard Trie insertion in $O(L)$ time.
3. **`search(word)` via `dfs(nodeIdx, word, pos)`:**
   - **Base Case:** If `pos == word.size()`, return `nodes[nodeIdx].isEnd`.
   - **Wildcard `'.'`:** Loop $i \in [0, 25]$. For every valid child `nxt = nodes[nodeIdx].next[i] != -1`, recursively call `dfs(nxt, word, pos + 1)`. If any returns `true`, immediately return `true`. Otherwise return `false`.
   - **Literal Character `c`:** Follow `nxt = nodes[nodeIdx].next[c - 'a']`. If `nxt == -1`, return `false`; otherwise return `dfs(nxt, word, pos + 1)`.

## F. C++ Solution
Arena-based `WordDictionary` combining $O(L)$ Trie insertion with pruned DFS for `'.'` wildcards.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E11_design_add_and_search_words_data_structure/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:**
  - `addWord`: $O(L)$, where $L = |\text{word}|$.
  - `search`: $O(L)$ when there are no wildcards; $O(\Sigma^d \cdot L)$ in the worst case with $d$ wildcards ($\Sigma = 26$, and with $d \le 2$ this is at most $26^2 \cdot L = 676L$), bounded overall by the number of nodes in the Trie.
- **Auxiliary Space Complexity:** $O(L)$ recursion stack during `search`; $O(L)$ new nodes per `addWord`.
- **Total Space Complexity:** $O(N \cdot \Sigma)$ where $N$ is the total number of Trie nodes created.

## H. Dry Run
Operations: `addWord("bad")`, `addWord("dad")`, `search(".ad")`, `search("b..")`, `search("b.")`.
- `addWord("bad")`, `addWord("dad")`: root `0` has children `'b'` and `'d'`, both leading to `'a' -> 'd'` (`isEnd = true`).
- `search(".ad")`: at `pos = 0`, `'.'` tries `'b'` (exists) -> `'a'` -> `'d'` -> `pos == 3`, `isEnd == true` -> returns `true` immediately.
- `search("b..")`: `'b'` exists -> `'.'` tries `'a'` -> `'.'` tries `'d'` -> `isEnd == true` -> returns `true`.
- `search("b.")`: `'b'` exists -> `'.'` tries `'a'` -> `pos == 2`, `isEnd == false` -> returns `false`.

## I. Edge Cases
- Query with only wildcards (e.g. `"..."`): explores all paths of length 3; returns `true` only if a 3-letter word was added.
- Query shorter or longer than any stored word: base case `pos == word.size()` checks `isEnd`, preventing partial-prefix false positives.
- Duplicate `addWord` calls: idempotent.

## J. Correctness Explanation
`dfs(nodeIdx, word, pos)` returns `true` if and only if there is a path from `nodeIdx` to a node with `isEnd == true` whose edge labels match `word[pos..L-1]` (where `'.'` matches any edge label). Since `addWord` inserts every word into the Trie and sets `isEnd = true` only at word endings, `dfs(0, word, 0)` is `true` iff a matching word exists.

## K. Additional Learning Information
- **Key Takeaway:** Tries naturally support wildcard queries by branching DFS only across populated child slots.
- **Pattern:** P56 · Trie + Backtracking DFS.
- **Common Mistakes:**
  - Returning `true` when reaching `pos == word.size()` without checking `isEnd`.
  - Iterating over all 26 children even when `next[i] == -1`, causing null/invalid node access.
- **Interview Tips:** Point out why a hash set fails for `'.'` queries when $L$ is moderate and $d$ is small, or how length-bucketing + Trie further prunes searches if needed.
