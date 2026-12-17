# Maximum XOR With an Element From Array

## A. Problem Information
- **ID:** N12
- **Title:** Maximum XOR With an Element From Array
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/maximum-xor-with-an-element-from-array/
- **Topic(s):** N Bit Manipulation
- **Pattern:** P56 · Trie (Primary), P200 · Offline Query Processing (Secondary)
- **Difficulty:** Hard (Level: Advanced)

## B. Original Information from Excel
- **Approach:** Nodes with children + end flag; insert/search/prefix in O(length); prune DFS with the trie.
- **What You Learn (Hint/Learning):** Offline queries + trie
- **Complexity:** O(L) per operation
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer array `nums` and a 2D array `queries` where `queries[i] = [x_i, m_i]`, compute an array `answer` where `answer[i]` is the maximum value of `x_i XOR nums[j]` for any `nums[j] <= m_i`. If all elements in `nums` are strictly greater than `m_i`, `answer[i] = -1`.

**Constraints:**
- $1 \le \text{nums.length}, \text{queries.length} \le 10^5$
- $\text{queries}[i]\text{.length} == 2$
- $0 \le \text{nums}[j], x_i, m_i \le 10^9$

## D. Intuition
To maximize `x XOR y` for a fixed `x` across a set of numbers `y`, a **Binary Trie** (from most significant bit `29` down to `0`) lets us greedily pick the opposite bit of `x` at each level in $O(30)$ time.

However, each query also has an upper bound `m_i`: only `nums[j] <= m_i` are eligible. If we process queries **offline**:
- Sort `nums` in ascending order.
- Sort `queries` by `m_i` in ascending order (preserving original indices).
As `m_i` increases monotonically, the set of eligible elements in `nums` only **grows**! We can insert each element of `nums` into the Binary Trie at most once using a two-pointer scan.

## E. Optimal Approach
1. Sort `nums` in ascending order.
2. Pair each query `[x_i, m_i]` with its original index `i`, and sort the queries by `m_i` ascending.
3. Maintain a flat array-backed `BinaryTrie` (bits `29` down to `0`, since $10^9 < 2^{30}$) and a pointer `ptr = 0` into `nums`.
4. For each sorted query `(m, x, idx)`:
   - While `ptr < nums.size()` and `nums[ptr] <= m`, insert `nums[ptr++]` into the trie.
   - If `ptr == 0` (no element in `nums` is $\le m$), `ans[idx] = -1`.
   - Otherwise, query `trie.maxXor(x)` by greedily choosing bit `(bit ^ 1)` whenever that child exists, else falling back to `bit`.
5. Return `ans`.

## F. C++ Solution
Uses a flat `vector<array<int, 2>>` Binary Trie combined with offline sorting of both `nums` and `queries` by `m_i`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/N12_maximum_xor_with_an_element_from_array/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(N \log N + Q \log Q + (N + Q) \cdot B)$, where $N = \text{nums.length}$, $Q = \text{queries.length}$, and $B = 30$ (number of bits for $10^9$). Sorting takes $O(N \log N + Q \log Q)$, each number is inserted once in $O(B)$, and each query traverses $O(B)$ nodes.
- **Auxiliary Space Complexity:** $O(N \cdot B + Q)$ for the Trie nodes and sorted query metadata.
- **Total Space Complexity:** $O(N \cdot B + Q)$.

## H. Dry Run
`nums = [0, 1, 2, 3, 4]`, `queries = [[3, 1], [1, 3], [5, 6]]`
1. `nums` is already sorted.
2. Sorted queries by `m_i`: `(1, 3, idx=0)`, `(3, 1, idx=1)`, `(6, 5, idx=2)`.
3. Query `(m=1, x=3, idx=0)`:
   - Insert `0, 1` (`ptr = 2`).
   - Max XOR with `3` (`011` in binary) among `{000, 001}` is `3 ^ 0 = 3`. `ans[0] = 3`.
4. Query `(m=3, x=1, idx=1)`:
   - Insert `2, 3` (`ptr = 4`).
   - Max XOR with `1` (`001`) among `{000, 001, 010, 011}` is `1 ^ 2 = 3`. `ans[1] = 3`.
5. Query `(m=6, x=5, idx=2)`:
   - Insert `4` (`ptr = 5`).
   - Max XOR with `5` (`101`) among `{0..4}` is `5 ^ 2 = 7`. `ans[2] = 7`.
Result: `[3, 3, 7]`.

## I. Edge Cases
- `m_i < min(nums)`: `ptr` stays `0`, so `ans[idx]` remains `-1`.
- `nums` contains `0` and `m_i == 0`: `0` is inserted, `ptr > 0`, returns `x_i ^ 0 = x_i`.
- Duplicate values in `nums` or `queries`: Handled naturally; inserting duplicates into the trie is idempotent.

## J. Correctness Explanation
When processing query `(m, x, idx)`, `ptr` has advanced to include all and only those elements `nums[j] <= m` because both `nums` and `queries` are sorted in non-decreasing order. In the Binary Trie, at bit `b` from `29` down to `0`, choosing `(x_b ^ 1)` sets bit `b` of the XOR to `1`, which strictly dominates any choice that sets bit `b` to `0` regardless of lower bits (`2^b > sum_{k=0}^{b-1} 2^k`). Thus the greedy top-down traversal always finds the exact maximum XOR.

## K. Additional Learning Information
- **Key Takeaway:** When queries have monotonic threshold constraints (`nums[j] <= m_i`), offline sorting turns a dynamic/restricted problem into an append-only structure.
- **Pattern:** Offline Query Processing + Binary Trie.
- **Common Mistakes:**
  - Using `MAX_BIT = 30` or `31` unnecessarily or `28` (too small: $2^{29} - 1 < 10^9 < 2^{30}$ so bit `29` is needed).
  - Allocating Trie nodes with `new` per node, which causes high pointer-chasing overhead and potential TLE/MLE.
- **Interview Tips:** Mention that if queries had to be answered **online**, you could use a Persistent Binary Trie (or store `min_val` in each Trie node and only traverse branches with `min_val <= m_i`).
- **Related Concepts:** Maximum XOR of Two Numbers in an Array (LC 421), Persistent Trie.
