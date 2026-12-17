# X13 · Stream of Characters

## A. Problem Information
- **ID:** X13 (Num ID: 335)
- **Title:** Stream of Characters
- **Platform:** LeetCode ([Problem 1032](https://leetcode.com/problems/stream-of-characters/))
- **Topic(s):** Array, String, Design, Trie, Data Stream
- **Pattern:** P56 · Trie, P197 · Design Data Structures
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Nodes with children + end flag; insert/search/prefix in O(length); prune DFS with the trie.
- **What You Learn:** Reversed trie
- **Complexity:** O(L) per operation
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Design `StreamChecker` initialized with `words`. Each call to `query(char letter)` appends `letter` to an ongoing character stream and returns `true` if any **suffix** of the stream so far matches a word in `words`.

- **Constraints:**
  - $1 \le \text{words.length} \le 2000$
  - $1 \le \text{words[i].length} \le 200$
  - Lowercase English letters only.
  - At most $4 \times 10^4$ calls to `query`.
- **Key Observations:**
  - Checking if any suffix of `stream` matches a word in `words` is equivalent to checking if any **prefix** of `reverse(stream)` matches a word in `reverse(words)`.
  - Since $\max |w| \le 200$, we only ever need to keep the last `maxLen` characters of the stream.

## D. Intuition
If we build a forward Trie, we would have to maintain a list of all active partial-match pointers across the stream, which can grow large. Instead, if we **reverse every word** and insert it into a Trie, then on each `query(letter)` we simply walk **backwards** from the newest character through the Trie. The moment we hit `isEnd == true`, a suffix matches; the moment a child is `-1`, no longer suffix can match, so we stop early.

## E. Optimal Approach
1. **Build Reversed Trie:**
   - Store Trie nodes in a contiguous `std::vector<TrieNode>` pool (each node has `std::array<int, 26> next` initialized to `-1`, and `bool isEnd = false`).
   - For each word `w` in `words`, update `maxLen_ = max(maxLen_, w.size())` and insert `w` from `w.size() - 1` down to `0`.
2. **Query:**
   - Push `letter` to `std::deque<char> stream_`. If `stream_.size() > maxLen_`, pop from the front.
   - Start at root `cur = 0`, iterate `i` from `stream_.size() - 1` down to `0`:
     - Advance `cur = nodes_[cur].next[stream_[i] - 'a']`.
     - If `cur == -1`, return `false`.
     - If `nodes_[cur].isEnd`, return `true`.
   - Return `false`.
3. **Alternatives & Trade-offs:**
   - *Aho-Corasick Automaton:* Achieves $O(1)$ per `query` (amortized / worst-case) with failure links, but is significantly more complex to implement in an interview, whereas Reversed Trie is $O(L)$ ($L \le 200$) and very concise.

## F. C++ Solution
Implemented with a vector-backed reversed Trie and bounded `std::deque<char>` buffer in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/X13_stream_of_characters/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:**
  - Constructor: $O(\sum |w|)$ to insert all reversed words.
  - `query`: $O(L)$ where $L = \max_{w \in \text{words}} |w| \le 200$.
- **Auxiliary Space:** $O(26 \cdot \sum |w|)$ for the Trie nodes + $O(L)$ for the bounded stream deque.
- **Total Space:** $O(26 \cdot \sum |w| + L)$.

## H. Dry Run
`words = ["cd", "f", "kl"]`, `maxLen_ = 2`.
Reversed words in Trie: `"dc"`, `"f"`, `"lk"`.
- `query('a')`: `stream = ['a']`. `'a'` not in root -> `false`.
- `query('c')`: `stream = ['a', 'c']`. `'c'` not in root -> `false`.
- `query('d')`: `stream = ['c', 'd']`. `'d'` -> `'c'` -> `isEnd == true` -> `true`.
- `query('e')`: `stream = ['d', 'e']`. `'e'` not in root -> `false`.
- `query('f')`: `stream = ['e', 'f']`. `'f'` -> `isEnd == true` -> `true`.

## I. Edge Cases
- Duplicate words in `words`: setting `isEnd = true` multiple times is idempotent.
- One word is a suffix of another (e.g., `"a"` and `"ba"`): walking backwards hits `"a"`'s `isEnd` immediately and returns `true` without needing to walk further.
- Very long stream ($4 \times 10^4$ queries): `stream_` is capped at `maxLen_` ($\le 200$), keeping memory $O(L)$.

## J. Correctness Explanation
A word $w$ of length $k$ is a suffix of the stream $s_1 s_2 \dots s_t$ if and only if $w[k-1] = s_t, w[k-2] = s_{t-1}, \dots, w[0] = s_{t-k+1}$. Since $k \le \text{maxLen}$, all needed characters are present in `stream_`. Walking from `stream_.back()` backwards follows the exact reversed characters of any matching suffix in the reversed Trie.

## K. Additional Learning Information
- **Key Takeaway:** Whenever a problem asks to match **suffixes** of a growing stream against a dictionary, reverse the dictionary and use a standard Trie.
- **Pattern:** P56 · Trie + P197 · Design Data Structures.
- **Common Mistakes:**
  - Storing the entire stream without capping its length at `maxLen`.
  - Building a forward Trie and trying to track all active nodes, which degrades to $O(\text{active pointers})$ per query.
- **Interview Tips:** Mention Aho-Corasick as an $O(1)$-per-query follow-up if $L$ were very large (e.g., $10^5$).
- **Related Concepts:** Aho-Corasick, Implement Trie (LC 208), Word Search II (LC 212).
