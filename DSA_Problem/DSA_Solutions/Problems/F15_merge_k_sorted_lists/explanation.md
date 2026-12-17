# F15 · Merge k Sorted Lists

## A. Problem Information
- **Problem ID:** F15
- **Title:** Merge k Sorted Lists
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/merge-k-sorted-lists/
- **Topic(s):** F Linked Lists
- **Pattern:** P63 · Merge K Lists (with P113 · Merge K Sorted)
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Min-heap of (value, list index, node), or pairwise divide-and-conquer.
- **Hint / What You Learn:** Heap or pairwise merge
- **Complexity:** O(N log k)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
You are given an array of `k` linked lists `lists`, each sorted in ascending order. Merge all the linked lists into one sorted linked list and return it.

- **Input:** `lists` (`vector<ListNode*>` of size $k$).
- **Output:** `ListNode*` pointing to the head of the merged sorted list.
- **Constraints:**
  - $k = \text{lists.length} \in [0, 10^4]$.
  - Each list length $\in [0, 500]$.
  - Total number of nodes $N \in [0, 10^4]$.
  - $-10^4 \le \text{lists[i][j]} \le 10^4$.
- **Key Observations:**
  - Merging lists one-by-one sequentially (`((L0 + L1) + L2) + ...`) takes $O(Nk)$ time because early nodes are re-scanned up to $k$ times.
  - Pairing lists in a binary-tree fashion ensures each node participates in at most $\lceil \log_2 k \rceil$ merges.

## D. Intuition
Think of a tournament bracket with $k$ sorted lists. In round 1 (`interval = 1`), we merge pairs `(0, 1), (2, 3), (4, 5), ...` into `lists[0], lists[2], lists[4], ...`. In round 2 (`interval = 2`), we merge `(0, 2), (4, 6), ...`, and so on. Each round halves the number of remaining lists, so after $\lceil \log_2 k \rceil$ rounds only `lists[0]` remains, and every node has been touched at most $\lceil \log_2 k \rceil$ times.

## E. Optimal Approach
1. **Guard:** If `lists.empty()`, return `nullptr`.
2. **Helper `mergeTwoLists(l1, l2)`:** Standard linear two-pointer merge with a stack-allocated `dummy` node.
3. **Bottom-Up Pairwise Merging:**
   - For `interval = 1; interval < n; interval *= 2`:
     - For `i = 0; i + interval < n; i += interval * 2`:
       - `lists[i] = mergeTwoLists(lists[i], lists[i + interval])`.
4. **Return:** `lists[0]`.

**Alternative & Trade-offs:**
- *Min-Heap (`priority_queue`):* Push the head of each non-empty list into a min-heap of size $\le k$, repeatedly pop the minimum and push its `next`. Also $O(N \log k)$ time, uses $O(k)$ auxiliary space, and is ideal when lists arrive as streams rather than an in-memory array. Pairwise divide-and-conquer achieves $O(1)$ auxiliary space.

## F. C++ Solution
Uses iterative bottom-up pairwise divide-and-conquer to merge all $k$ lists in $O(N \log k)$ time and $O(1)$ auxiliary space.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/F15_merge_k_sorted_lists/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(N \log k)$ — There are $\lceil \log_2 k \rceil$ rounds, and in each round every node belongs to at most one merged pair, so each round takes $O(N)$ total work.
- **Auxiliary Space Complexity:** $O(1)$ — Iterative merging reuses `lists[i]` in-place without recursion or a heap.
- **Total Space Complexity:** $O(N + k)$ for the input `lists` vector and nodes.

## H. Dry Run
`lists = [1->4->5, 1->3->4, 2->6]` ($k = 3$).
- **`interval = 1`:**
  - `i = 0`: merge `lists[0]` (`1->4->5`) and `lists[1]` (`1->3->4`) -> `lists[0] = 1->1->3->4->4->5`.
  - `i = 2`: `2 + 1 < 3` is false, so `lists[2]` (`2->6`) stays as is.
- **`interval = 2`:**
  - `i = 0`: merge `lists[0]` and `lists[2]` (`2->6`) -> `lists[0] = 1->1->2->3->4->4->5->6`.
- Return `lists[0]`.

## I. Edge Cases
- `lists` is empty (`k = 0`): Returns `nullptr`.
- Some or all lists in `lists` are `nullptr`: `mergeTwoLists` handles `nullptr` inputs cleanly.
- `k = 1`: Outer loop does not execute; returns `lists[0]`.

## J. Correctness Explanation
**Invariant:** Before round `interval`, for every $i$ that is a multiple of `interval`, `lists[i]` holds the sorted merge of the original lists `[i, min(i + interval, n))`.
- *Base (`interval = 1`):* Each `lists[i]` is already sorted.
- *Step:* Merging `lists[i]` and `lists[i + interval]` produces the sorted merge of `[i, min(i + 2 * interval, n))`. When `i + interval >= n`, `lists[i]` already covers `[i, n)`.
- *Termination (`interval >= n`):* `lists[0]` holds the sorted merge of `[0, n)`.

## K. Additional Learning Information
- **Key Takeaway:** Bottom-up pairwise merging beats sequential merging ($O(N \log k)$ vs $O(Nk)$) and beats the min-heap in space ($O(1)$ vs $O(k)$).
- **Pattern:** P63 · Merge K Lists.
- **Common Mistakes:** Sequential merging (`O(Nk)` TLE/suboptimal); forgetting to check `lists.empty()` before accessing `lists[0]`.
- **Interview Tips:** Mention both the Min-Heap ($O(k)$ space, works on streams) and Pairwise Divide-and-Conquer ($O(1)$ space, optimal for in-memory arrays).
- **Related Concepts:** Sort List (F13), Merge Two Sorted Lists.
