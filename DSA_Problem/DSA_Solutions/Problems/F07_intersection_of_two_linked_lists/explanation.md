# F07 — Intersection of Two Linked Lists

## A. Problem Information
- **ID:** F07 (Num ID: 117)
- **Title:** Intersection of Two Linked Lists
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/intersection-of-two-linked-lists/
- **Topic(s):** Linked Lists
- **Pattern:** P66 · List Intersection
- **Difficulty:** Easy

---

## B. Original Information from Excel
- **Approach:** `Two pointers that switch to the other list's head at the end; they meet at the intersection.`
- **Hint / What You Learn:** `Pointer swap trick`
- **Complexity:** `O(n+m), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given the heads of two singly linked lists `headA` and `headB`, return the node at which the two lists intersect (share the exact same `ListNode` reference in memory). If they do not intersect, return `nullptr`.
- **Input:** `ListNode *headA`, `ListNode *headB`.
- **Output:** `ListNode*` — the first shared node, or `nullptr`.
- **Constraints:**
  - $1 \le m, n \le 3 \times 10^4$ (lengths of `listA` and `listB`).
  - $1 \le \text{Node.val} \le 10^5$.
  - There are no cycles anywhere in the entire linked structure.
  - The linked lists must retain their original structure after the function returns.
- **Key Observations:**
  - Once two singly linked lists intersect, they share all subsequent nodes until `nullptr` (a Y-shape).
  - The reason two pointers starting at `headA` and `headB` don't meet at the intersection is that the two prefixes before the intersection may have different lengths ($a \ne b$).

---

## D. Intuition
If Alice walks path A (length $a + c$) and then immediately walks path B (length $b + c$), she walks $a + c + b$ steps to reach the intersection on her second pass.
If Bob walks path B (length $b + c$) and then immediately walks path A (length $a + c$), he walks $b + c + a$ steps to reach the intersection on his second pass.
Since $a + c + b = b + c + a$, they arrive at the intersection node at the **exact same step**!
And if there is no intersection ($c = 0$), both walk $a + b$ steps and meet at `nullptr` at the exact same time.

---

## E. Optimal Approach
### Two-Pointer Head-Swap Trick
1. If `headA == nullptr || headB == nullptr`, return `nullptr`.
2. Initialize `pA = headA`, `pB = headB`.
3. Loop while `pA != pB`:
   - `pA = (pA == nullptr) ? headB : pA->next;`
   - `pB = (pB == nullptr) ? headA : pB->next;`
4. Return `pA` (either the intersection node or `nullptr`).

### Alternatives & Trade-offs
- **Length Difference Method:** Compute lengths $m$ and $n$, advance the longer list by $|m - n|$ steps, then advance both together until `pA == pB`. Also $O(m + n)$ time and $O(1)$ space, just slightly more code.
- **Hash Set:** Store all nodes of `headA` in an `unordered_set<ListNode*>`, then scan `headB`. $O(m + n)$ time, $O(m)$ space.

---

## F. C++ Solution
Uses the pointer-swap technique to equalize path lengths in $O(1)$ space without modifying the lists.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(m + n)$, where $m$ and $n$ are the lengths of `headA` and `headB`. Each pointer traverses at most $m + n + 1$ steps.
- **Auxiliary Space Complexity:** $O(1)$, using only two pointers `pA` and `pB`.
- **Total Space Complexity:** $O(m + n)$ including the input lists ($O(1)$ extra).

---

## H. Dry Run
Input: `A = 4 -> 1 -> 8 -> 4 -> 5`, `B = 5 -> 6 -> 1 -> 8 -> 4 -> 5` (intersection at node `8`, so $a=2, b=3, c=3$).
- `pA` path: `4, 1, 8, 4, 5, null, 5, 6, 1, 8` (reaches `8` after 9 steps).
- `pB` path: `5, 6, 1, 8, 4, 5, null, 4, 1, 8` (reaches `8` after 9 steps).
- `pA == pB` at node `8` -> returns node `8`.

---

## I. Edge Cases
1. **No intersection:** Both pointers traverse $m + n$ nodes and become `nullptr` simultaneously (`pA == pB == nullptr`), returning `nullptr` (no infinite loop!).
2. **Equal lengths, intersecting:** They meet on the first pass without even swapping.
3. **One list is a suffix of the other (`headA` is the intersection):** `pA` finishes `A`, swaps to `headB`, and meets `pB` at `headA`.
4. **Either list is `nullptr`:** Guard returns `nullptr` immediately.

---

## J. Correctness Explanation
Let $a$ be the number of nodes in A before the intersection, $b$ the number in B before the intersection, and $c$ the number of shared nodes ($c \ge 0$).
- **Case $c > 0$:** After $a + c + b$ advances (where transitioning from the last node to `nullptr` and then to the other head counts `nullptr` as 1 step), `pA` is at the intersection node. Similarly, after $b + c + a$ advances, `pB` is at the intersection node. Since $a + c + b = b + c + a$, they meet at the first shared node (if not earlier when $a = b$).
- **Case $c = 0$ (no intersection):** After $m + n$ advances, both `pA` and `pB` reach `nullptr` simultaneously (`pA == pB == nullptr`), terminating the loop and returning `nullptr`.

---

## K. Additional Learning Information
- **Key Takeaway:** Let `pA` and `pB` actually hit `nullptr` before switching heads; if you skip `nullptr` (`pA->next == nullptr ? headB : pA->next`), non-intersecting lists of different lengths could loop forever!
- **Pattern:** `P66 · List Intersection`.
- **Common Mistakes:**
  - Switching at `pA->next == nullptr` instead of `pA == nullptr` (causes infinite loop when there is no intersection!).
  - Comparing `pA->val == pB->val` instead of pointer equality `pA == pB`.
- **Interview Tips:** Explain both the length-difference approach and the pointer-swap trick; the pointer-swap trick is famous for its elegance.
- **Related Concepts:** Lowest Common Ancestor of a Binary Tree III (LeetCode 1650 — identical pointer-swap trick using `parent` pointers!).
