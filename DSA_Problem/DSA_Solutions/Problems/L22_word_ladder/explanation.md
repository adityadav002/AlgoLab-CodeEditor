# Word Ladder

## A. Problem Information
- **ID:** L22 (Numeric ID: 245)
- **Title:** Word Ladder
- **Platform:** LeetCode (Problem 127)
- **URL:** https://leetcode.com/problems/word-ladder/
- **Topic(s):** Graphs, BFS, Hash Table, String
- **Pattern:** P130 · BFS
- **Difficulty:** Hard (Sheet Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** `Queue; mark visited when ENQUEUING; gives shortest paths in unweighted graphs.`
- **What You Learn:** `Implicit graph BFS`
- **Complexity:** `O(V+E)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given two words `beginWord` and `endWord`, and a dictionary `wordList`, find the **number of words** in the shortest transformation sequence from `beginWord` to `endWord` such that:
1. Only one letter can be changed at a time.
2. Each transformed word must exist in `wordList` (`beginWord` does not need to be in `wordList`).

Return `0` if no such transformation sequence exists.

**Constraints:**
- `1 <= beginWord.length <= 10`
- `endWord.length == beginWord.length`
- `1 <= wordList.length <= 5000`
- All words consist of lowercase English letters and `wordList` has unique words.

**Key Observations:**
1. Each word is a node in an **implicit unweighted graph**, and two words share an edge if they differ by exactly 1 character.
2. Since the graph is unweighted, **BFS** finds the shortest transformation sequence.
3. Instead of comparing every pair of words ($O(N^2 \cdot L)$), we can generate all $25 \cdot L$ single-character mutations of a word and look them up in an `unordered_set` in $O(L)$ time.

---

## D. Intuition
Standard BFS explores outward from `beginWord` level by level, where each level corresponds to one letter change. Because we know both `beginWord` and `endWord` (and `endWord` must be in `wordList`), we can optimize BFS into **Bidirectional BFS**: expand simultaneously from `beginWord` and `endWord`, always expanding whichever frontier is smaller. When the two frontiers meet, we have found the shortest path while exploring dramatically fewer states.

---

## E. Optimal Approach
### Bidirectional BFS
1. Insert all words from `wordList` into an `unordered_set<string> dict`. If `endWord` is not in `dict`, return `0`.
2. Initialize two frontier sets: `beginSet = {beginWord}` and `endSet = {endWord}`. Erase both from `dict` so they aren't revisited.
3. Set `steps = 1`.
4. While both `beginSet` and `endSet` are non-empty:
   - Swap `beginSet` and `endSet` if `beginSet.size() > endSet.size()`, so we always expand the smaller set.
   - Create `nextSet`. For each `word` in `beginSet`:
     - For each position `i` from `0` to `L - 1`, try replacing `word[i]` with `'a'..'z'`:
       - If the mutated word is in `endSet`, return `steps + 1`.
       - If it is in `dict`, insert it into `nextSet` and erase it from `dict` (marking it visited upon enqueuing).
   - Set `beginSet = move(nextSet)` and increment `steps`.
5. Return `0` if the frontiers never meet.

---

## F. C++ Solution
The solution implements Bidirectional BFS with `unordered_set<string>` for $O(L)$ average lookup and in-place character mutation.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L22_word_ladder/solution.cpp).

---

## G. Complexity Analysis
Let $N = \text{wordList.length}$ and $L = \text{beginWord.length}$.
- **Time Complexity:** $O(N \cdot L^2)$ in the worst case. Each of the $N$ words is expanded at most once, generating $25 \cdot L$ candidate strings, each taking $O(L)$ time to hash and look up in `unordered_set`. Bidirectional BFS significantly reduces the explored fraction of $N$ in practice.
- **Auxiliary Space Complexity:** $O(N \cdot L)$ for `dict`, `beginSet`, and `endSet`.
- **Total Space Complexity:** $O(N \cdot L)$.

---

## H. Dry Run
**Input:** `beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]`

1. `beginSet = {"hit"}`, `endSet = {"cog"}`, `dict = {"hot","dot","dog","lot","log"}`, `steps = 1`.
2. Expand `beginSet` (`"hit"`): `"hot"` found in `dict` -> `nextSet = {"hot"}`, `dict.erase("hot")`, `steps = 2`.
3. Expand `beginSet` (`"hot"`): `"dot"`, `"lot"` found -> `nextSet = {"dot", "lot"}`, `steps = 3`.
4. `beginSet` has size 2, `endSet` has size 1 -> swap! `beginSet = {"cog"}`, `endSet = {"dot", "lot"}`.
5. Expand `"cog"`: `"dog"`, `"log"` found -> `nextSet = {"dog", "log"}`, `steps = 4`.
6. `beginSet = {"dog", "log"}`, `endSet = {"dot", "lot"}`.
7. Expand `"dog"`: `"dot"` is in `endSet`! Return `steps + 1 = 5`.

---

## I. Edge Cases
- **`endWord` not in `wordList`:** Immediately returns `0`.
- **Disconnected dictionary:** Frontiers become empty before meeting, returns `0`.
- **Single-character words (`L = 1`):** Works identically; returns `2` if `endWord` is in `wordList`.

---

## J. Correctness Explanation
In an unweighted graph, BFS visits vertices in non-decreasing order of shortest-path distance from the source. Bidirectional BFS runs two simultaneous BFSs from `beginWord` (at distance $d_1$) and `endWord` (at distance $d_2$). Every word in `beginSet` is at distance `d_1` from `beginWord` and every word in `endSet` is at distance `d_2` from `endWord`, with `d_1 + d_2 = steps - 1`. When a word in `beginSet` has an edge to a word in `endSet`, we have a valid path of `d_1 + 1 + d_2 + 1 = steps + 1` vertices, and because no smaller `steps` had an intersection, this is guaranteed to be the shortest path.

---

## K. Additional Learning Information
- **Key Takeaway:** Always mark nodes as visited **when enqueuing** (here, by erasing from `dict`) to prevent duplicate entries in the queue/next frontier.
- **Pattern:** Implicit Graph BFS / Bidirectional BFS.
- **Common Mistakes:**
  - Marking nodes visited when *popping* instead of when *enqueuing*, causing exponential blowup in the queue.
  - Forgetting to check if `endWord` is in `wordList` before starting.
- **Interview Tips:** Start by explaining standard BFS, then propose Bidirectional BFS as the optimal follow-up to cut the search space from $b^d$ to $2 \cdot b^{d/2}$.
- **Related Concepts:** Word Ladder II (LC 126), Minimum Genetic Mutation (LC 433), Open the Lock (LC 752).
