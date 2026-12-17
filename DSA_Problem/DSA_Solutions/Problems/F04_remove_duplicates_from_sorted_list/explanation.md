# F04 — Remove Duplicates from Sorted List

## A. Problem Information
- **ID:** F04 (Num ID: 114)
- **Title:** Remove Duplicates from Sorted List
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/remove-duplicates-from-sorted-list/
- **Topic(s):** Linked Lists
- **Pattern:** P21 · Same-Direction (Reader/Writer)
- **Difficulty:** Easy

---

## B. Original Information from Excel
- **Approach:** `'read' scans, 'write' marks the next keep position; copy only wanted elements.`
- **Hint / What You Learn:** `Pointer rewiring`
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given the `head` of a sorted linked list, delete all duplicates such that each element appears only once. Return the linked list sorted as well.
- **Input:** `ListNode* head` — sorted in non-decreasing order.
- **Output:** `ListNode*` — head of the deduplicated sorted list.
- **Constraints:**
  - Number of nodes $n \in [0, 300]$.
  - $-100 \le \text{Node.val} \le 100$.
  - The list is guaranteed to be sorted in ascending order.
- **Key Observations:**
  - Because the list is sorted, all duplicate values are adjacent.
  - The first node (if non-null) is always kept, so `head` never changes.

---

## D. Intuition
Since equal values sit right next to each other, stand at a node `curr` and look at `curr->next`. If it has the same value as `curr`, skip over it by rewiring `curr->next = curr->next->next` (and stay at `curr` in case there are more duplicates of the same value). Only when `curr->next` has a different value do you advance `curr` forward.

---

## E. Optimal Approach
### In-Place Pointer Rewiring
1. Set `curr = head`.
2. While `curr != nullptr && curr->next != nullptr`:
   - If `curr->val == curr->next->val`, bypass the duplicate: `curr->next = curr->next->next`.
   - Else, advance `curr = curr->next`.
3. Return `head`.

### Alternatives & Trade-offs
- **Explicit two-pointer (`write` and `read`):** Keep `write = head` and `read = head->next`; whenever `read->val != write->val`, set `write->next = read` and `write = read`; finally set `write->next = nullptr`. Both approaches are $O(n)$ time and $O(1)$ space; single-pointer rewiring is slightly more concise.
- **Memory management note:** In LeetCode, bypassing nodes without `delete` is standard because the harness owns node lifetimes. In production C++, you would save the bypassed node and `delete` it if the list owns its memory.

---

## F. C++ Solution
Uses a single `curr` pointer to bypass consecutive duplicate nodes in one pass.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes. Each iteration either advances `curr` or removes one node from the list, so the loop runs at most $n - 1$ times.
- **Auxiliary Space Complexity:** $O(1)$, using only one pointer `curr`.
- **Total Space Complexity:** $O(n)$ including the input list ($O(1)$ extra).

---

## H. Dry Run
Input: `1 -> 1 -> 2 -> 3 -> 3 -> null`

| Step | `curr` | `curr->next` | Comparison | Action / List State |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `1` (1st) | `1` (2nd) | `1 == 1` | Bypass 2nd `1`: `1 -> 2 -> 3 -> 3` |
| 2 | `1` (1st) | `2` | `1 != 2` | Advance `curr` to `2` |
| 3 | `2` | `3` (1st) | `2 != 3` | Advance `curr` to `3` |
| 4 | `3` (1st) | `3` (2nd) | `3 == 3` | Bypass 2nd `3`: `1 -> 2 -> 3 -> null` |
| End | `3` (1st) | `null` | `curr->next == null` | Return `head` (`1 -> 2 -> 3`) |

---

## I. Edge Cases
1. **Empty list (`nullptr`):** Loop doesn't run, returns `nullptr`.
2. **Single node (`1 -> null`):** `curr->next == nullptr`, returns `1`.
3. **All elements identical (`1 -> 1 -> 1 -> null`):** Keeps bypassing until `curr->next == nullptr`, returns `1 -> null`.
4. **No duplicates (`1 -> 2 -> 3 -> null`):** Advances through each node unchanged.

---

## J. Correctness Explanation
**Loop Invariant:** All nodes from `head` up to and including `curr` are strictly increasing (no duplicates), and `curr->next` points to the remainder of the original list.
- When `curr->val == curr->next->val`, removing `curr->next` preserves the invariant without advancing `curr` (so triple+ duplicates are also caught).
- When `curr->val < curr->next->val`, advancing `curr = curr->next` extends the strictly increasing prefix by one node.
- Upon termination (`curr == nullptr` or `curr->next == nullptr`), the entire reachable list from `head` is strictly increasing.

---

## K. Additional Learning Information
- **Key Takeaway:** Do **not** advance `curr` when you delete/skip `curr->next`; otherwise you miss 3 or more consecutive duplicates (e.g., `1 -> 1 -> 1`).
- **Pattern:** `P21 · Same-Direction (Reader/Writer)`.
- **Common Mistakes:**
  - Advancing `curr = curr->next` in both branches of the `if/else`.
- **Interview Tips:** Ask whether you should `delete` removed nodes to avoid memory leaks (good C++ habit to mention, even if LeetCode's test harness manages node memory).
- **Related Concepts:** Remove Duplicates from Sorted List II (LeetCode 82 — remove all occurrences of duplicates, requires a dummy node), Remove Duplicates from Sorted Array (LeetCode 26).
