# Alien Dictionary

## A. Problem Information
- **ID:** L23 (Numeric ID: 246)
- **Title:** Alien Dictionary
- **Platform:** LeetCode (Problem 269, Premium)
- **URL:** https://leetcode.com/problems/alien-dictionary/
- **Topic(s):** Graphs, Topological Sort, String
- **Pattern:** P134 · Topological Sort (Kahn's)
- **Difficulty:** Hard (Sheet Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** `Indegree counts; queue zero-indegree nodes; fewer than V outputs => a cycle exists.`
- **What You Learn:** `Build edges from adjacent words`
- **Complexity:** `O(V+E)`
- **Link Note:** `LeetCode Premium (subscription may be needed)`
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
There is a new alien language that uses the English alphabet, but the order of the letters is unknown. You are given a list of strings `words` from the alien language's dictionary, where the strings in `words` are **sorted lexicographically** by the rules of this new language.

Return a string of the **unique letters** in the new alien language sorted in **lexicographically increasing order** by the new language's rules. If there is no valid ordering, return `""`. If there are multiple valid orderings, return any of them.

**Constraints:**
- `1 <= words.length <= 100`
- `1 <= words[i].length <= 100`
- `words[i]` consists of only lowercase English letters.

**Key Observations:**
1. Comparing two adjacent words `words[i]` and `words[i + 1]` at their **first differing character** `c1 != c2` gives a directed ordering constraint `c1 -> c2`.
2. Characters after the first difference carry **no** ordering information.
3. If `words[i]` is strictly longer than `words[i + 1]` and `words[i + 1]` is a prefix of `words[i]` (e.g., `["abc", "ab"]`), the input is invalid and we must return `""`.
4. A valid character ordering exists if and only if the resulting directed graph is a **DAG** (no cycles).

---

## D. Intuition
Each unique character is a vertex in a directed graph, and each ordering constraint `u -> v` is a directed edge. Finding a valid dictionary order is equivalent to finding a **topological sort** of this graph. Using **Kahn's algorithm** (BFS with indegrees), we repeatedly output vertices with `indegree == 0` and decrement their neighbors' indegrees. If a cycle exists, the nodes in the cycle will never reach `indegree == 0`, so the output length will be strictly less than the number of unique characters.

---

## E. Optimal Approach
### Graph Construction + Kahn's Topological Sort
1. Scan all words to record all `present` characters (up to 26) and count `uniqueChars`.
2. For each adjacent pair `(w1, w2) = (words[i], words[i + 1])`:
   - Scan `j = 0 .. min(w1.size(), w2.size()) - 1`.
   - At the first `w1[j] != w2[j]`, add directed edge `w1[j] -> w2[j]` (using a `26 x 26` boolean adjacency matrix so duplicate edges aren't counted twice in `indegree`), then `break`.
   - If no difference was found and `w1.size() > w2.size()`, return `""` immediately.
3. Push all present characters with `indegree == 0` into a queue.
4. While the queue is not empty:
   - Pop `u`, append `'a' + u` to `order`.
   - For each neighbor `v` of `u`, decrement `indegree[v]`; if it becomes `0`, push `v`.
5. If `order.size() == uniqueChars`, return `order`; otherwise return `""`.

---

## F. C++ Solution
The solution uses fixed-size `std::array` structures (size 26) for zero heap allocations during graph construction and Kahn's BFS.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L23_alien_dictionary/solution.cpp).

---

## G. Complexity Analysis
Let $C$ be the total number of characters across all words, $U \le 26$ be the number of unique characters ($V = U$), and $E \le \min(U^2, N)$ be the number of edges.
- **Time Complexity:** $O(C)$ to scan all words and build edges, plus $O(U + E) = O(U^2)$ for Kahn's algorithm. Since $U \le 26$, total time is $O(C)$.
- **Auxiliary Space Complexity:** $O(U^2)$ (constant $26 \times 26$ arrays) for the adjacency matrix and indegrees.
- **Total Space Complexity:** $O(C + U^2)$.

---

## H. Dry Run
**Input:** `words = ["wrt", "wrf", "er", "ett", "rftt"]`

1. Unique characters: `w, r, t, f, e` (`uniqueChars = 5`).
2. Adjacent comparisons:
   - `"wrt"` vs `"wrf"`: first diff at index 2 -> `t -> f`.
   - `"wrf"` vs `"er"`: first diff at index 0 -> `w -> e`.
   - `"er"` vs `"ett"`: first diff at index 1 -> `r -> t`.
   - `"ett"` vs `"rftt"`: first diff at index 0 -> `e -> r`.
3. Indegrees: `w: 0, e: 1, r: 1, t: 1, f: 1`.
4. Kahn's BFS:
   - Queue `[w]`. Pop `w` -> `order = "w"`, `indegree[e]` becomes `0`, push `e`.
   - Pop `e` -> `order = "we"`, `indegree[r]` becomes `0`, push `r`.
   - Pop `r` -> `order = "wer"`, `indegree[t]` becomes `0`, push `t`.
   - Pop `t` -> `order = "wert"`, `indegree[f]` becomes `0`, push `f`.
   - Pop `f` -> `order = "wertf"`.
5. `order.size() == 5 == uniqueChars`. Return `"wertf"`.

---

## I. Edge Cases
- **Invalid prefix (`["abc", "ab"]`):** Caught by `!foundDiff && w1.size() > w2.size()`, returns `""`.
- **Valid prefix (`["ab", "abc"]`):** Produces no edges from this pair, but both characters are still included in `present`.
- **Single word (`["z"]`):** No edges; returns `"z"`.
- **Cycle (`["z", "x", "z"]`):** Edges `z -> x` and `x -> z`; neither has `indegree == 0`, so `order.size() < uniqueChars`, returns `""`.
- **Duplicate edges:** Prevented by checking `if (!adj[u][v])` before incrementing `indegree[v]`.

---

## J. Correctness Explanation
By transitivity of lexicographical ordering, comparing every adjacent pair `(words[i], words[i + 1])` is both necessary and sufficient to capture all pairwise ordering constraints in `words`. Kahn's algorithm only outputs a vertex after all its predecessors have been output, guaranteeing every constraint `u -> v` has `u` before `v`. If and only if the graph has a cycle, at least one vertex in the cycle always has a predecessor in the cycle, so `indegree` never reaches `0` and `order.size() < uniqueChars`.

---

## K. Additional Learning Information
- **Key Takeaway:** Always check the prefix edge case (`w1.size() > w2.size()` when `w2` is a prefix of `w1`) and deduplicate edges before incrementing `indegree`.
- **Pattern:** Topological Sort (Kahn's Algorithm).
- **Common Mistakes:**
  - Forgetting to include characters from words that have no edges (e.g., `["abc", "abd"]` still needs `'a'` and `'b'` in the output).
  - Double-counting `indegree[v]` when the same edge `u -> v` is discovered from multiple adjacent pairs.
  - Missing the invalid prefix case `["abc", "ab"]`.
- **Interview Tips:** Discuss how to return the lexicographically smallest valid order if required (replace `queue` with a min-heap `priority_queue`).
- **Related Concepts:** Course Schedule II (LC 210), Verifying an Alien Dictionary (LC 953).
