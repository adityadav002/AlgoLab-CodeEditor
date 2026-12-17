# F08 — Remove Nth Node From End of List

## A. Problem Information
- **ID:** F08 (Num ID: 118)
- **Title:** Remove Nth Node From End of List
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/remove-nth-node-from-end-of-list/
- **Topic(s):** Linked Lists
- **Pattern:** P64 · Dummy Node, P22 · Fast & Slow Pointers
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `A fake head removes special cases for insert/delete at the head.`
- **Hint / What You Learn:** `Gap pointers`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given the `head` of a linked list, remove the $n$-th node from the end of the list and return its head.
- **Input:** `ListNode* head`, `int n` ($1$-indexed from the end).
- **Output:** `ListNode*` — head of the modified list.
- **Constraints:**
  - Number of nodes $sz \in [1, 30]$.
  - $0 \le \text{Node.val} \le 100$.
  - $1 \le n \le sz$.
  - Follow-up: Could you do this in one pass?
- **Key Observations:**
  - To delete a node, we need a pointer to the node **before** it.
  - If we need to delete the head itself ($n = sz$), there is no node before `head` unless we introduce a `dummy` node before `head`.
  - Maintaining a fixed gap of $n + 1$ steps between `fast` and `slow` lets us find the predecessor of the target node in a single pass.

---

## D. Intuition
Imagine holding a rigid stick of length $n + 1$. Slide the stick forward along the list until its front end (`fast`) falls off the end (`nullptr`). At that moment, the back end (`slow`) is resting on the node right before the $n$-th node from the end!

---

## E. Optimal Approach
### One-Pass Gap Pointers with Dummy Node
1. Create `ListNode dummy(0, head)` and initialize `slow = &dummy`, `fast = &dummy`.
2. Advance `fast` by `n + 1` steps so the gap between `fast` and `slow` is `n + 1` nodes.
3. Advance both `slow` and `fast` one step at a time until `fast == nullptr`.
4. Now `slow->next` is the $n$-th node from the end. Bypass it: `slow->next = slow->next->next`.
5. Return `dummy.next`.

### Alternatives & Trade-offs
- **Two-pass:** Count total length $L$, then walk $L - n$ steps from `dummy` to delete `slow->next`. Same $O(L)$ time and $O(1)$ space, but requires two passes.

---

## F. C++ Solution
Uses a stack-allocated `dummy` node and a fixed gap of $n + 1$ between `fast` and `slow` to remove the target node in one pass.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(L)$, where $L$ is the number of nodes in the list. `fast` traverses $L + 1$ steps total in a single pass.
- **Auxiliary Space Complexity:** $O(1)$, using only a stack-allocated `dummy` node and two pointers.
- **Total Space Complexity:** $O(L)$ including the input list ($O(1)$ extra).

---

## H. Dry Run
Input: `1 -> 2 -> 3 -> 4 -> 5`, `n = 2`
`dummy -> 1 -> 2 -> 3 -> 4 -> 5 -> null`

1. Advance `fast` by `n + 1 = 3` steps from `dummy`:
   - `i = 0`: `fast = 1`
   - `i = 1`: `fast = 2`
   - `i = 2`: `fast = 3`
   - `slow = dummy`, `fast = 3` (gap is 3).
2. Advance both until `fast == null`:
   - `slow = 1`, `fast = 4`
   - `slow = 2`, `fast = 5`
   - `slow = 3`, `fast = null` -> stop!
3. Bypass `slow->next` (`4`): `3->next = 5`.
4. Return `dummy.next` (`1 -> 2 -> 3 -> 5`).

---

## I. Edge Cases
1. **Remove the head ($n = L$):** `fast` advances $L + 1$ steps to `nullptr` immediately. The `while` loop doesn't run, `slow` stays at `dummy`, and `dummy.next = dummy.next->next` cleanly removes the original head!
2. **Single node (`1`, `n = 1`):** `dummy.next` becomes `nullptr`, returns `nullptr`.
3. **Remove the tail (`n = 1`):** `slow` stops at the second-to-last node, sets `slow->next = nullptr`.

---

## J. Correctness Explanation
Let the list with `dummy` have indices $0$ (`dummy`), $1, 2, \dots, L$ (`head` is $1$, tail is $L$), and `nullptr` at index $L + 1$.
- After `n + 1` steps, `fast` is at index $n + 1$ and `slow` is at index $0$, so $\text{index}(\text{fast}) - \text{index}(\text{slow}) = n + 1$.
- When `fast` reaches `nullptr` (index $L + 1$), `slow` is at index $(L + 1) - (n + 1) = L - n$.
- Therefore `slow->next` is at index $L - n + 1$, which is the $n$-th node from the end (for $n = 1$, index $L$; for $n = L$, index $1$).

---

## K. Additional Learning Information
- **Key Takeaway:** Always use a `dummy` node when the head itself might be deleted.
- **Pattern:** `P64 · Dummy Node` + `P22 · Fast & Slow Pointers`.
- **Common Mistakes:**
  - Advancing `fast` by `n` steps instead of `n + 1` steps (then `slow` lands ON the node to delete instead of BEFORE it).
  - Not using a dummy node and crashing when $n = L$.
- **Interview Tips:** Mention that if this were production C++ with manual memory management, we would save `ListNode* toDelete = slow->next;` and `delete toDelete;` after rewiring.
- **Related Concepts:** Swapping Nodes in a Linked List (LeetCode 1721), Delete the Middle Node of a Linked List (LeetCode 2095).
