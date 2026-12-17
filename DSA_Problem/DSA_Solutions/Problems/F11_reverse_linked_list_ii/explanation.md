# F11 · Reverse Linked List II

## A. Problem Information
- **Problem ID:** F11
- **Title:** Reverse Linked List II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/reverse-linked-list-ii/
- **Topic(s):** F Linked Lists
- **Pattern:** P60 · Linked List Reversal
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** prev/cur/next: save next, repoint cur.next, advance. For sublists track the node before the sublist.
- **Hint / What You Learn:** Sublist reversal
- **Complexity:** O(n), O(1)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given the `head` of a singly linked list and two 1-indexed integers `left` and `right` (`1 <= left <= right <= n`), reverse the nodes of the list from position `left` to position `right` in-place, and return the head of the modified list.

- **Input:** `head` (`ListNode*`), `left` (`int`), `right` (`int`).
- **Output:** `ListNode*` pointing to the head of the modified list.
- **Constraints:**
  - Number of nodes $n \in [1, 500]$.
  - $-500 \le \text{Node.val} \le 500$.
  - $1 \le \text{left} \le \text{right} \le n$.
- **Key Observations:**
  - If `left == 1`, the head of the entire list changes, so using a dummy node before `head` avoids special-casing `left == 1`.
  - We only need to reverse `right - left` links, and we can do it in a single pass.

## D. Intuition
To reverse a contiguous sublist `[left, right]` without losing track of the rest of the list, we anchor a pointer `prev` at position `left - 1` (just before the sublist). `curr` starts at position `left` and remains pointing to that same node throughout the reversal—as we pull each subsequent node `curr->next` out and move it to the front of the sublist (right after `prev`), `curr` naturally slides rightward to become the tail of the reversed sublist, already connected to position `right + 1`.

## E. Optimal Approach
1. **Guard:** If `!head || left == right`, return `head`.
2. **Dummy Node:** Create `dummy(0, head)` and set `prev = &dummy`.
3. **Locate Pre-Sublist Node:** Advance `prev` `left - 1` times so `prev` points to node `left - 1`.
4. **Head-Insertion Reversal:** Set `curr = prev->next`. Repeat `right - left` times:
   - `nextNode = curr->next`
   - `curr->next = nextNode->next` (detach `nextNode`)
   - `nextNode->next = prev->next` (point `nextNode` to current sublist head)
   - `prev->next = nextNode` (make `nextNode` the new sublist head)
5. **Return:** `dummy.next`.

**Alternative & Trade-offs:**
- *Two-step cut & reverse:* Cut before `left` and after `right`, reverse the isolated sublist with standard `prev/curr/next`, then stitch both ends back. Also $O(n)$ time and $O(1)$ space, but requires tracking 4 boundary pointers instead of 2. Head-insertion is cleaner for one-pass reversal.

## F. C++ Solution
The solution implements single-pass in-place sublist reversal using a stack-allocated dummy node and head-insertion.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/F11_reverse_linked_list_ii/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — At most `left - 1` steps to position `prev` plus `right - left` constant-time pointer rewirings, totaling $\text{right} - 1 \le n - 1$ steps.
- **Auxiliary Space Complexity:** $O(1)$ — Only a fixed number of pointers (`dummy`, `prev`, `curr`, `nextNode`).
- **Total Space Complexity:** $O(n)$ including the input linked list.

## H. Dry Run
List: `1 -> 2 -> 3 -> 4 -> 5`, `left = 2`, `right = 4`.
- `dummy -> 1 -> 2 -> 3 -> 4 -> 5`.
- Advance `prev` `left - 1 = 1` time: `prev = 1`, `curr = 2`.
- Loop `right - left = 2` times:
  - **Iter 1:** `nextNode = 3`. `2->next = 4`, `3->next = 2`, `1->next = 3`.
    List: `dummy -> 1 -> 3 -> 2 -> 4 -> 5` (`prev = 1`, `curr = 2`).
  - **Iter 2:** `nextNode = 4`. `2->next = 5`, `4->next = 3`, `1->next = 4`.
    List: `dummy -> 1 -> 4 -> 3 -> 2 -> 5` (`prev = 1`, `curr = 2`).
- Return `dummy.next` = `1 -> 4 -> 3 -> 2 -> 5`.

## I. Edge Cases
- `left == right`: No reversal needed; early return.
- `left == 1`: Dummy node ensures `prev = &dummy` works identically without modifying special head logic.
- `right == n`: `curr->next` becomes `nullptr` on the last iteration; handled cleanly.
- Single-node list (`n = 1`, `left = right = 1`): Early return yields `head`.

## J. Correctness Explanation
**Loop Invariant:** Before iteration $k$ ($0 \le k \le \text{right} - \text{left}$), the nodes from original positions `left` through `left + k` appear immediately after `prev` in reversed order, `curr` points to the node originally at `left` (now the last of those $k+1$ nodes), and `curr->next` points to the node originally at `left + k + 1`.
- *Base ($k=0$):* `prev->next` is `curr` (position `left`), `curr->next` is `left + 1`.
- *Step:* Moving `curr->next` (position `left + k + 1`) to `prev->next` prepends it to the reversed prefix and advances `curr->next` to `left + k + 2`, preserving the invariant.
- *Termination ($k = \text{right} - \text{left}$):* Positions `left`..`right` are reversed, and `curr->next` points to `right + 1`.

## K. Additional Learning Information
- **Key Takeaway:** Head-insertion after a fixed `prev` node reverses any sublist in a single pass without cutting the list.
- **Pattern:** P60 · Linked List Reversal.
- **Common Mistakes:** Off-by-one errors when advancing `prev` (`left - 1` times vs `left` times) or looping (`right - left` times vs `right - left + 1` times); forgetting a dummy node when `left == 1`.
- **Interview Tips:** Mention the dummy node pattern upfront—it eliminates head-change edge cases across almost all linked list problems.
- **Related Concepts:** Reverse Linked List (F10), Reverse Nodes in k-Group (F16).
