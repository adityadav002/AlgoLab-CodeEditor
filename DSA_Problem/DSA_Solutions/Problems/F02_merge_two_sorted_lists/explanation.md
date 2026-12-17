# F02 — Merge Two Sorted Lists

## A. Problem Information
- **ID:** F02 (Num ID: 112)
- **Title:** Merge Two Sorted Lists
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/merge-two-sorted-lists/
- **Topic(s):** Linked Lists
- **Pattern:** P62 · Merge Two Lists, P64 · Dummy Node
- **Difficulty:** Easy

---

## B. Original Information from Excel
- **Approach:** `Dummy head + tail pointer; always append the smaller node.`
- **Hint / What You Learn:** `Dummy node`
- **Complexity:** `O(n+m)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Merge two sorted singly linked lists `list1` and `list2` into one sorted linked list by splicing together the nodes of the two lists, and return its head.
- **Input:** Two pointers `list1` and `list2`, each sorted in non-decreasing order.
- **Output:** `ListNode*` — head of the merged sorted list.
- **Constraints:**
  - Number of nodes in both lists is in $[0, 50]$.
  - $-100 \le \text{Node.val} \le 100$.
  - Both `list1` and `list2` are sorted in non-decreasing order.
- **Key Observations:**
  - Using a stack-allocated `dummy` node eliminates special-case logic for initializing the head of the merged list.
  - Once one list is exhausted, the remaining nodes of the other list are already sorted and linked, so we can attach the remainder in $O(1)$ time.

---

## D. Intuition
Think of merging two sorted decks of cards face-up on a table. At each step, compare the top card of both decks, take the smaller one, and place it at the end of your output pile. When one deck runs out, simply pick up the rest of the other deck and place it on the output pile.

---

## E. Optimal Approach
### Iterative Dummy-Node Merge
1. Create a stack-allocated `ListNode dummy(0)` and a `tail` pointer initialized to `&dummy`.
2. While both `list1` and `list2` are non-null:
   - If `list1->val <= list2->val`, attach `list1` to `tail->next` and advance `list1`.
   - Otherwise, attach `list2` to `tail->next` and advance `list2`.
   - Advance `tail = tail->next`.
3. Attach whichever list is non-null: `tail->next = (list1 != nullptr) ? list1 : list2`.
4. Return `dummy.next`.

### Alternatives & Trade-offs
- **Recursive approach:** Compare `list1->val` and `list2->val`, set the smaller node's `next` to the recursive merge of the rest. Clean, but uses $O(n + m)$ call-stack space, whereas the iterative approach uses $O(1)$ space.

---

## F. C++ Solution
The solution uses a stack-allocated dummy node and splices existing nodes in-place without allocating new `ListNode`s on the heap.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n + m)$, where $n$ and $m$ are the lengths of `list1` and `list2`. Each comparison advances one of the two pointers until at least one list is exhausted.
- **Auxiliary Space Complexity:** $O(1)$, using only a stack-allocated `dummy` node and a `tail` pointer.
- **Total Space Complexity:** $O(n + m)$ for the existing input nodes (no new nodes allocated).

---

## H. Dry Run
Input: `list1 = 1 -> 2 -> 4`, `list2 = 1 -> 3 -> 4`

| Step | `list1` | `list2` | Comparison | Merged List (`dummy.next`) |
| :--- | :--- | :--- | :--- | :--- |
| Init | `1` | `1` | `-` | `(empty)` |
| 1 | `1` | `1` | `1 <= 1` | `1` (from `list1`), `list1 -> 2` |
| 2 | `2` | `1` | `2 > 1` | `1 -> 1` (from `list2`), `list2 -> 3` |
| 3 | `2` | `3` | `2 <= 3` | `1 -> 1 -> 2`, `list1 -> 4` |
| 4 | `4` | `3` | `4 > 3` | `1 -> 1 -> 2 -> 3`, `list2 -> 4` |
| 5 | `4` | `4` | `4 <= 4` | `1 -> 1 -> 2 -> 3 -> 4`, `list1 -> null` |
| End | `null` | `4` | Attach `list2` | `1 -> 1 -> 2 -> 3 -> 4 -> 4` |

---

## I. Edge Cases
1. **Both lists empty:** Loop doesn't run, `tail->next = nullptr`, returns `nullptr`.
2. **One list empty:** Loop doesn't run, attaches the non-empty list directly.
3. **All elements of one list smaller than the other:** Exhausts the first list, then attaches the entire second list in one pointer assignment.
4. **Duplicate values across lists:** Handled cleanly by `<=`.

---

## J. Correctness Explanation
**Loop Invariant:** At the start of each iteration:
1. The list from `dummy.next` through `tail` is sorted in non-decreasing order.
2. Every node in `dummy.next ... tail` has value $\le$ every remaining node in `list1` and `list2`.
3. `list1` and `list2` remain sorted.

- **Maintenance:** Appending `min(list1->val, list2->val)` preserves non-decreasing order since it is $\ge$ `tail->val` and $\le$ all remaining nodes in both lists.
- **Termination:** One list becomes `nullptr`. All remaining nodes in the other list are $\ge$ `tail->val` and already sorted, so attaching them yields a completely sorted merged list.

---

## K. Additional Learning Information
- **Key Takeaway:** Always reach for a stack-allocated `ListNode dummy(0)` when building or modifying a linked list whose head might change.
- **Pattern:** `P62 · Merge Two Lists` + `P64 · Dummy Node`.
- **Common Mistakes:**
  - Allocating `new ListNode(0)` with `new` and forgetting to `delete` it (memory leak in C++). Prefer stack allocation `ListNode dummy(0);`!
  - Writing a `while` loop to copy remaining nodes one-by-one when a single `tail->next = ...` suffices.
- **Interview Tips:** Highlight that splicing existing nodes in-place avoids heap allocations and achieves $O(1)$ auxiliary space.
- **Related Concepts:** Merge k Sorted Lists (LeetCode 23), Sort List (LeetCode 148 — merge sort on linked list).
