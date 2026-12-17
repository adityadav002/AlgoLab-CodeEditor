# F16 · Reverse Nodes in k-Group

## A. Problem Information
- **Problem ID:** F16
- **Title:** Reverse Nodes in k-Group
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/reverse-nodes-in-k-group/
- **Topic(s):** F Linked Lists
- **Pattern:** P60 · Linked List Reversal
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** prev/cur/next: save next, repoint cur.next, advance. For sublists track the node before the sublist.
- **Hint / What You Learn:** Group reverse + reconnect
- **Complexity:** O(n), O(1)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given the `head` of a linked list, reverse the nodes of the list `k` at a time, and return the modified list. If the number of nodes is not a multiple of `k`, then left-out nodes at the end should remain as-is. You may not alter the values in the list's nodes; only nodes themselves may be changed.

- **Input:** `head` (`ListNode*`), `k` (`int`).
- **Output:** `ListNode*` pointing to the head of the modified list.
- **Constraints:**
  - Number of nodes $n \in [1, 5000]$.
  - $0 \le \text{Node.val} \le 1000$.
  - $1 \le k \le n$.
- **Follow-up:** Solve in $O(1)$ extra memory space.
- **Key Observations:**
  - Before reversing a group, we must verify that at least `k` nodes remain; otherwise, we leave the tail untouched.
  - Using `prev = groupNext` when reversing a group automatically links the new group tail to the start of the next group.

## D. Intuition
Using a `dummy` node before `head`, we maintain `groupPrev` pointing to the node right before the current group of `k` nodes. First, we probe `k` steps ahead from `groupPrev` to find `kth`. If `kth` is `nullptr`, fewer than `k` nodes remain and we stop. Otherwise, we reverse `[groupPrev->next, kth]` by initializing `prev = kth->next` (`groupNext`), then update `groupPrev->next = kth` and move `groupPrev` to the old group head (which is now the group tail).

## E. Optimal Approach
1. **Guard:** If `!head || k <= 1`, return `head`.
2. **Setup:** Create `dummy(0, head)` and `groupPrev = &dummy`.
3. **Loop:**
   - Find `kth = getKth(groupPrev, k)`. If `!kth`, `break`.
   - Save `groupNext = kth->next`.
   - Reverse nodes from `curr = groupPrev->next` until `curr == groupNext`, starting with `prev = groupNext`.
   - Save `newGroupTail = groupPrev->next`, set `groupPrev->next = kth`, and update `groupPrev = newGroupTail`.
4. **Return:** `dummy.next`.

**Alternative & Trade-offs:**
- *Recursive:* Check `k` nodes, reverse `k` nodes, and recursively set `head->next = reverseKGroup(curr, k)`. Clean, but uses $O(n/k)$ stack space instead of $O(1)$.

## F. C++ Solution
Implements iterative group-by-group reversal with $O(1)$ auxiliary space.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/F16_reverse_nodes_in_k_group/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — Each node is visited at most twice (once by `getKth`, once during reversal).
- **Auxiliary Space Complexity:** $O(1)$ — Iterative implementation using only pointer variables.
- **Total Space Complexity:** $O(n)$ including the input linked list.

## H. Dry Run
List: `1 -> 2 -> 3 -> 4 -> 5`, `k = 2`.
- `dummy -> 1 -> 2 -> 3 -> 4 -> 5`, `groupPrev = dummy`.
- **Group 1:** `kth = 2`, `groupNext = 3`.
  - Reverse `1 -> 2` with `prev = 3`: `1 -> 3`, `2 -> 1`.
  - `dummy->next = 2`, `groupPrev = 1`. List: `dummy -> 2 -> 1 -> 3 -> 4 -> 5`.
- **Group 2:** `kth = 4`, `groupNext = 5`.
  - Reverse `3 -> 4` with `prev = 5`: `3 -> 5`, `4 -> 3`.
  - `1->next = 4`, `groupPrev = 3`. List: `dummy -> 2 -> 1 -> 4 -> 3 -> 5`.
- **Group 3:** `getKth(3, 2)` returns `nullptr` -> `break`.
- Return `2 -> 1 -> 4 -> 3 -> 5`.

## I. Edge Cases
- `k == 1`: Early return; list is unchanged.
- `k == n`: Reverses the entire list in one group.
- `n % k != 0`: Trailing nodes (< `k`) are left in original order.

## J. Correctness Explanation
**Invariant:** At the start of each iteration, all nodes before and including `groupPrev` are in their final `k`-reversed order, and `groupPrev->next` points to the first unreversed node. When `k` nodes exist, reversing `[groupPrev->next .. kth]` with `prev = groupNext` makes `kth` the new head and `oldHead` (`groupPrev->next`) point to `groupNext`. Setting `groupPrev->next = kth` and `groupPrev = oldHead` restores the invariant for the next group.

## K. Additional Learning Information
- **Key Takeaway:** Initializing `prev = groupNext` during group reversal eliminates an extra pointer-stitching step at the tail of the reversed group.
- **Pattern:** P60 · Linked List Reversal.
- **Common Mistakes:** Reversing the trailing `< k` nodes; forgetting to save `newGroupTail = groupPrev->next` before overwriting `groupPrev->next = kth`.
- **Interview Tips:** Walk through the pointer reconnection (`newGroupTail = groupPrev->next`) on a small example so you don't lose the reference.
- **Related Concepts:** Reverse Linked List II (F11), Swap Nodes in Pairs (`k = 2` special case).
