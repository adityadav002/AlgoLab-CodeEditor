# E10 · Implement Trie (Prefix Tree)

## A. Problem Information
- **ID:** E10
- **Title:** Implement Trie (Prefix Tree)
- **Platform:** LeetCode (Problem 208)
- **URL:** https://leetcode.com/problems/implement-trie-prefix-tree/
- **Topic(s):** Strings, Trie, Design
- **Pattern:** P56 · Trie
- **Difficulty:** Medium (Level: Medium)

## B. Original Information from Excel
- **Approach:** Nodes with children + end flag; insert/search/prefix in O(length); prune DFS with the trie.
- **Hint / What You Learn:** Node + end flag
- **Complexity:** `O(L) per operation`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Design and implement a `Trie` class supporting three operations on lowercase English strings:
1. `Trie()`: Initializes the trie object.
2. `void insert(string word)`: Inserts `word` into the trie.
3. `bool search(string word)`: Returns `true` if `word` was previously inserted, `false` otherwise.
4. `bool startsWith(string prefix)`: Returns `true` if any previously inserted word has `prefix` as a prefix, `false` otherwise.

- **Constraints:** $1 \le |\text{word}|, |\text{prefix}| \le 2000$, characters in `'a'..'z'`, at most $3 \times 10^4$ total calls.

## D. Intuition
A Trie stores strings character by character along paths from a shared root. Each node has up to 26 outgoing transitions (`'a'` to `'z'`) and a boolean `isEnd` flag indicating whether a complete inserted word ends at that node. Shared prefixes share the exact same path from the root.

## E. Optimal Approach
1. **Node Representation:** Use an arena (`vector<Node> nodes`) where `nodes[0]` is the root. Each `Node` stores `array<int, 26> next` (initialized to `-1`) and `bool isEnd = false`.
   - Using an arena of indices instead of heap-allocated `Node*` pointers avoids manual memory management, reduces allocator overhead, and improves cache locality.
2. **`insert(word)`:** Start at `cur = 0`. For each character `c`, compute `idx = c - 'a'`. If `nodes[cur].next[idx] == -1`, append a new `Node` to `nodes` and store its index. Advance `cur = nodes[cur].next[idx]`. After the loop, set `nodes[cur].isEnd = true`.
3. **`findNode(s)` helper:** Walk from `cur = 0` along the characters of `s`. If any transition is `-1`, return `-1`. Otherwise return `cur`.
4. **`search(word)`:** Call `nodeIdx = findNode(word)` and return `nodeIdx != -1 && nodes[nodeIdx].isEnd`.
5. **`startsWith(prefix)`:** Return `findNode(prefix) != -1`.

## F. C++ Solution
Arena-based `Trie` using `vector<Node>` with fixed 26-way `array<int, 26>` transitions and a shared `findNode` helper for `search` and `startsWith`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E10_implement_trie_prefix_tree/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(L)$ per `insert`, `search`, and `startsWith` call, where $L$ is the length of `word` or `prefix`.
- **Auxiliary Space Complexity:** $O(1)$ per `search`/`startsWith`; $O(L)$ worst-case new nodes per `insert`.
- **Total Space Complexity:** $O(N \cdot \Sigma)$ where $N$ is the total number of trie nodes created (at most total characters inserted) and $\Sigma = 26$.

## H. Dry Run
Operations: `insert("apple")`, `search("apple")`, `search("app")`, `startsWith("app")`, `insert("app")`, `search("app")`.
1. `insert("apple")`: creates nodes `0 -a-> 1 -p-> 2 -p-> 3 -l-> 4 -e-> 5`, sets `nodes[5].isEnd = true`.
2. `search("apple")`: `findNode("apple") == 5`, `nodes[5].isEnd == true` -> `true`.
3. `search("app")`: `findNode("app") == 3`, `nodes[3].isEnd == false` -> `false`.
4. `startsWith("app")`: `findNode("app") == 3 != -1` -> `true`.
5. `insert("app")`: follows `0 -> 1 -> 2 -> 3`, sets `nodes[3].isEnd = true`.
6. `search("app")`: `findNode("app") == 3`, `nodes[3].isEnd == true` -> `true`.

## I. Edge Cases
- Searching for a prefix of an inserted word (`search("app")` when only `"apple"` is inserted): must return `false` because `isEnd` is `false`.
- Inserting duplicate words: idempotent; sets `isEnd = true` again without creating duplicate nodes.
- Single-character words (`"a"`): works identically; root `0` is never marked `isEnd` unless empty string were inserted.

## J. Correctness Explanation
By induction on string length, `nodes[0]` represents the empty prefix `""`, and every node reachable by path $p$ represents prefix $p$. A path exists in the trie if and only if some inserted word has $p$ as a prefix (since nodes are only created during `insert`), and `isEnd` is `true` at node $p$ if and only if `insert(p)` was called.

## K. Additional Learning Information
- **Key Takeaway:** A Trie trades $O(\Sigma)$ space per node for $O(L)$ worst-case lookup independent of the number of stored words.
- **Pattern:** P56 · Trie.
- **Common Mistakes:**
  - Forgetting `isEnd` (causing `search("app")` to return `true` after `insert("apple")`).
  - Memory leaks when using raw `Node*` pointers without a destructor.
- **Interview Tips:** Mention `unordered_map<char, int>` as an alternative when the alphabet $\Sigma$ is large (e.g., Unicode), trading $O(1)$ array indexing for smaller per-node memory on sparse nodes.
