# F01 — Reverse Linked List

## A. Problem Information
- **ID:** F01 (Num ID: 111)
- **Title:** Reverse Linked List
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/reverse-linked-list/
- **Topic(s):** Linked Lists
- **Pattern:** P60 · Linked List Reversal
- **Difficulty:** Easy

---

## B. Original Information from Excel
- **Approach:** `prev/cur/next: save next, repoint cur.next, advance. For sublists track the node before the sublist.`
- **Hint / What You Learn:** `Iterative + recursive`
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given the `head` of a singly linked list, reverse the list in-place and return the new head (which was previously the tail).
- **Input:** `ListNode* head` — pointer to the first node of the singly linked list (may be `nullptr`).
- **Output:** `ListNode*` — pointer to the head of the reversed list.
- **Constraints:**
  - Number of nodes $n \in [0, 5000]$.
  - $-5000 \le \text{Node.val} \le 5000$.
- **Key Observations:**
  - In a singly linked list, each node only points forward (`next`). Reversing means flipping every `curr->next` pointer to point to its predecessor `prev`.
  - Before overwriting `curr->next`, we must save `curr->next` in a temporary pointer so we do not lose access to the remainder of the list.

---

## D. Intuition
Imagine a chain of people where each person has their hand on the shoulder of the person in front of them. To reverse the chain without anyone getting lost, you walk from front to back: before asking a person to turn around and grab the person behind them (`prev`), you note who they were originally holding (`nextTemp`). Once they turn around (`curr->next = prev`), you step forward to `nextTemp` and repeat. When you step off the end (`curr == nullptr`), `prev` is standing at the new front of the chain.

---

## E. Optimal Approach
### Iterative Three-Pointer Method (Optimal)
1. Initialize `prev = nullptr` and `curr = head`.
2. While `curr != nullptr`:
   - Save the next node: `nextTemp = curr->next`.
   - Reverse the link: `curr->next = prev`.
   - Advance `prev` to `curr`, and `curr` to `nextTemp`.
3. Return `prev`, which now points to the new head.

### Alternatives & Trade-offs
- **Recursive approach:** Reverse `head->next` recursively, then set `head->next->next = head` and `head->next = nullptr`. This also takes $O(n)$ time, but uses $O(n)$ call-stack space, which is worse than the iterative $O(1)$ space solution.

---

## F. C++ Solution
The iterative three-pointer solution reverses all `next` pointers in a single pass using constant extra space.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes in the linked list. Each node is visited and its `next` pointer is updated exactly once.
- **Auxiliary Space Complexity:** $O(1)$, using only three pointer variables (`prev`, `curr`, `nextTemp`).
- **Total Space Complexity:** $O(n)$ including the input linked list itself ($O(1)$ extra).

---

## H. Dry Run
Input: `1 -> 2 -> 3 -> nullptr`

| Step | `prev` | `curr` | `nextTemp` | Action / List State |
| :--- | :--- | :--- | :--- | :--- |
| Init | `null` | `1` | `-` | `1 -> 2 -> 3 -> null` |
| 1 | `null` | `1` | `2` | `1->next = null`; `prev = 1`, `curr = 2` |
| 2 | `1` | `2` | `3` | `2->next = 1`; `prev = 2`, `curr = 3` |
| 3 | `2` | `3` | `null` | `3->next = 2`; `prev = 3`, `curr = null` |
| End | `3` | `null` | `-` | Loop ends; return `3` (`3 -> 2 -> 1 -> null`) |

---

## I. Edge Cases
1. **Empty list (`head == nullptr`):** Loop does not execute; returns `nullptr`.
2. **Single-node list (`1 -> nullptr`):** Loop runs once, sets `1->next = nullptr`, returns `1`.
3. **Two-node list (`1 -> 2 -> nullptr`):** Properly reverses to `2 -> 1 -> nullptr`.

---

## J. Correctness Explanation
**Loop Invariant:** At the start of each iteration of the `while` loop:
1. `prev` points to the head of the already-reversed prefix of original nodes.
2. `curr` points to the head of the remaining unreversed suffix.
3. No nodes are lost or duplicated; the union of the `prev` list and `curr` list equals the original set of nodes.

- **Initialization:** `prev = nullptr` (empty reversed prefix) and `curr = head` (entire list unreversed). Invariant holds.
- **Maintenance:** Saving `nextTemp = curr->next` preserves the suffix. Setting `curr->next = prev` prepends `curr` to the reversed prefix. Advancing `prev = curr` and `curr = nextTemp` restores the invariant.
- **Termination:** When `curr == nullptr`, the unreversed suffix is empty, so `prev` is the head of the completely reversed list.

---

## K. Additional Learning Information
- **Key Takeaway:** Always save `curr->next` before modifying `curr->next` in linked list pointer manipulation.
- **Pattern:** `P60 · Linked List Reversal` — the fundamental building block for reversing sublists (Reverse Linked List II), K-group reversal, and palindrome checking.
- **Common Mistakes:**
  - Forgetting `curr->next = prev` or updating `curr = curr->next` after overwriting `curr->next` (causes infinite loop or lost nodes).
  - Returning `head` instead of `prev` (returns the old head, which is now the tail!).
- **Interview Tips:** Mention both the iterative ($O(1)$ space) and recursive ($O(n)$ stack space) solutions, and explain why iterative is preferred in production.
- **Related Concepts:** Reverse Linked List II (LeetCode 92), Reverse Nodes in k-Group (LeetCode 25), Palindrome Linked List (LeetCode 234).
