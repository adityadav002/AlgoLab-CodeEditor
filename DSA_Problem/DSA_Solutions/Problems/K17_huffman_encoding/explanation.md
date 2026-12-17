# K17 · Huffman Encoding

## A. Problem Information
- **ID:** K17
- **Title:** Huffman Encoding
- **Platform:** GfG
- **URL:** https://www.google.com/search?q=Huffman%20Encoding%20geeksforgeeks
- **Topic(s):** Greedy, Heap (Priority Queue), Tree
- **Pattern:** P127 · Huffman Coding
- **Difficulty:** Advanced (Excel Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** Min-heap: repeatedly merge the two lowest-frequency nodes.
- **Hint / What You Learn:** Merge two smallest
- **Expected Complexity:** O(n log n)
- **Link Note:** GfG: link is a search - open the GfG result
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given a string `S` of `N` distinct characters and an array `f` of size `N` representing the frequency of each character `S[i]`, build a **Huffman Tree** and return the Huffman codes for all characters in **preorder traversal** order of the tree.

**Rules:**
- Assign `'0'` to the left edge and `'1'` to the right edge.
- When merging two minimum-frequency nodes, the first popped node becomes the **left child** and the second popped node becomes the **right child**.
- Return `vector<string>` containing the binary codes visited in preorder (`Root -> Left -> Right`).

---

## D. Intuition
To minimize the weighted average code length $\sum f_i \cdot \text{depth}(i)$, characters with higher frequencies should sit closer to the root (shorter codes), while characters with lower frequencies should sit deeper (longer codes).
Greedily merging the **two smallest-frequency** subtrees at every step ensures that the two least frequent symbols end up at the maximum depth as siblings, which is provably optimal.

---

## E. Optimal Approach
1. Store tree nodes in a contiguous `vector<Node>` arena (avoids manual `new`/`delete` and memory leaks). Each `Node` holds `{freq, left, right}` where `left == right == -1` for leaves.
2. Push all `N` leaf indices `0 .. N-1` into a min-heap ordered by `pool[idx].freq` ascending.
3. While `minHeap.size() > 1`:
   - Pop `leftIdx` (smallest frequency).
   - Pop `rightIdx` (second smallest frequency).
   - Create an internal node with frequency `pool[leftIdx].freq + pool[rightIdx].freq` and children `(leftIdx, rightIdx)`.
   - Push the new node's index into `minHeap`.
4. The remaining index in `minHeap` is `rootIdx`.
5. Run a preorder DFS from `rootIdx`, appending `'0'` when going left and `'1'` when going right, collecting codes at leaves. (If `N == 1`, return `{"0"}`.)

---

## F. C++ Solution
Implemented in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/K17_huffman_encoding/solution.cpp).
Uses an index-based `vector<Node>` arena with `std::priority_queue` and a backtracking `string` during preorder traversal so no heap allocations per node are needed.

---

## G. Complexity Analysis
- **Time Complexity:** $O(N \log N)$ — building the min-heap takes $O(N \log N)$ (or $O(N)$), and there are $N - 1$ merges, each performing two pops and one push in $O(\log N)$. Preorder traversal visits $2N - 1$ nodes in $O(N)$ (outputting total code lengths up to $O(N^2)$ in the skewed Fibonacci-frequency worst case, though $N \le 26$ for distinct ASCII lowercase characters).
- **Auxiliary Space:** $O(N)$ — the `pool` holds at most $2N - 1$ nodes, and recursion depth is at most $N$.
- **Total Space:** $O(N)$.

---

## H. Dry Run
Suppose `S = "abc"`, `f = [5, 9, 12]`, `N = 3`:
1. Leaves in min-heap: `(a:5), (b:9), (c:12)`.
2. Pop `5` (left) and `9` (right) -> internal node `n1` with freq `14`, left=`a`, right=`b`. Heap: `(c:12), (n1:14)`.
3. Pop `12` (left) and `14` (right) -> root `n2` with freq `26`, left=`c`, right=`n1`. Heap: `(n2:26)`.
4. Preorder traversal from `n2`:
   - Left to `c`: `"0"`
   - Right to `n1` -> Left to `a`: `"10"`
   - Right to `n1` -> Right to `b`: `"11"`
5. Output: `["0", "10", "11"]`.

---

## I. Edge Cases
- **Single character (`N = 1`):** Returns `{"0"}` instead of an empty string.
- **Equal frequencies:** Tie-breaking by node index keeps the comparator strict weak ordering valid and deterministic.
- **Zero-length input (`N = 0`):** Returns `{}`.

---

## J. Correctness Explanation
By the **Huffman Exchange Argument**:
- In any optimal prefix-free tree, there exist two leaves of maximum depth that are siblings. Swapping them with the two lowest-frequency symbols cannot increase the total weighted path length $\sum f_i d_i$.
- Replacing those two leaves with a single merged node of frequency $f_1 + f_2$ reduces the problem to $N - 1$ symbols, whose cost differs from the $N$-symbol tree by exactly $f_1 + f_2$.
- By induction on $N$, repeatedly merging the two smallest frequencies produces a globally optimal prefix-free code.

---

## K. Additional Learning Information
- **Key Takeaway:** Always merge the two smallest-weight items in a min-heap to minimize weighted path length.
- **Pattern:** P127 · Huffman Coding.
- **Common Mistakes:**
  - Using a max-heap by forgetting `>` in the custom `priority_queue` comparator.
  - Returning an empty string `""` when `N == 1`.
  - Leaking raw `Node*` pointers instead of freeing them or using a `vector` arena.
- **Interview Tips:** Mention that if frequencies are already sorted, Huffman coding can be implemented in $O(N)$ using two queues instead of a heap.
- **Related Concepts:** Minimum Cost to Connect Sticks (LeetCode 1167), Optimal Merge Pattern.
