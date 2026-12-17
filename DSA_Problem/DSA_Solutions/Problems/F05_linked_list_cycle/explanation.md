# F05 — Linked List Cycle

## A. Problem Information
- **ID:** F05 (Num ID: 115)
- **Title:** Linked List Cycle
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/linked-list-cycle/
- **Topic(s):** Linked Lists
- **Pattern:** P61 · Cycle Detection (Floyd)
- **Difficulty:** Easy

---

## B. Original Information from Excel
- **Approach:** `Fast/slow meet => cycle. Reset one pointer to head and move both by 1 to find the cycle start.`
- **Hint / What You Learn:** `Floyd's meeting`
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given `head`, the head of a linked list, determine if the linked list has a cycle in it (i.e., some node can be reached again by continuously following `next` pointers).
- **Input:** `ListNode* head`.
- **Output:** `bool` — `true` if there is a cycle, `false` otherwise.
- **Constraints:**
  - Number of nodes $n \in [0, 10^4]$.
  - $-10^5 \le \text{Node.val} \le 10^5$.
  - `pos` is `-1` or a valid index in the linked list.
- **Key Observations:**
  - A hash set of visited `ListNode*` pointers works in $O(n)$ time, but uses $O(n)$ extra space.
  - Floyd's Tortoise and Hare algorithm detects a cycle in $O(1)$ space.

---

## D. Intuition
If two runners run on a track, one at speed 1 and the other at speed 2:
- If the track is a straight line with an end, the fast runner reaches the end (`nullptr`) first.
- If the track loops into a circle, both runners eventually enter the loop. Inside the loop, the fast runner closes the gap between them by 1 step every turn, so they are guaranteed to land on the exact same node!

---

## E. Optimal Approach
### Floyd's Cycle Detection (Tortoise and Hare)
1. Initialize `slow = head` and `fast = head`.
2. While `fast != nullptr && fast->next != nullptr`:
   - `slow = slow->next`
   - `fast = fast->next->next`
   - If `slow == fast`, return `true`.
3. If the loop exits (meaning `fast` reached `nullptr`), return `false`.

*(Note: For F05 we only need to return `bool`; resetting one pointer to `head` to find the cycle entry node is used in F09 — Linked List Cycle II.)*

### Alternatives & Trade-offs
- **Hash Set (`unordered_set<ListNode*>`):** $O(n)$ time, $O(n)$ space. Simpler to reason about if $O(1)$ space isn't required, but Floyd's algorithm is strictly better in space.

---

## F. C++ Solution
Implements Floyd's fast-and-slow pointer cycle detection in $O(1)$ space.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes.
  - If there is no cycle, `fast` reaches `nullptr` in $\le n/2$ steps.
  - If there is a cycle of length $C$ after a tail of length $T$: `slow` enters the cycle in $T$ steps, and once both are inside, `fast` catches `slow` in at most $C$ steps. Total steps $\le T + C = n$.
- **Auxiliary Space Complexity:** $O(1)$, using only two pointers.
- **Total Space Complexity:** $O(n)$ including the input list ($O(1)$ extra).

---

## H. Dry Run
Input: `3 -> 2 -> 0 -> -4` where `-4` points back to `2`

| Step | `slow` | `fast` | `slow == fast`? |
| :--- | :--- | :--- | :--- |
| Init | `3` | `3` | (before move) |
| 1 | `2` | `0` | No |
| 2 | `0` | `2` | No |
| 3 | `-4` | `-4` | **Yes** -> return `true` |

---

## I. Edge Cases
1. **Empty list (`nullptr`):** Loop doesn't execute, returns `false`.
2. **Single node, no cycle (`1 -> null`):** `fast->next == nullptr`, returns `false`.
3. **Single node, self-loop (`1 -> 1`):** `slow` moves to `1`, `fast` moves to `1`, `slow == fast` -> returns `true`.
4. **Two nodes with cycle (`1 -> 2 -> 1`):** `slow` moves to `2`, `fast` moves to `1`; next step `slow` moves to `1`, `fast` moves to `1` -> returns `true`.

---

## J. Correctness Explanation
- **No cycle:** `fast` advances 2 nodes per iteration in a finite acyclic list, so it must reach `nullptr` or a node with `next == nullptr` in at most $\lceil n/2 \rceil$ steps.
- **Cycle exists:** Once both `slow` and `fast` are inside the cycle of length $C$, let $d$ be the forward distance from `fast` to `slow` along the cycle ($0 \le d < C$). Each iteration, `fast` moves 2 steps and `slow` moves 1 step, so $d$ decreases by $1 \pmod C$. Therefore $d$ must reach $0$ within at most $C$ steps, guaranteeing `slow == fast`.

---

## K. Additional Learning Information
- **Key Takeaway:** Always move `slow` and `fast` **before** checking `if (slow == fast)`, because both start at `head`.
- **Pattern:** `P61 · Cycle Detection (Floyd)`.
- **Common Mistakes:**
  - Checking `if (slow == fast)` before advancing (immediately returns `true` at `head`!).
  - Comparing `slow->val == fast->val` instead of `slow == fast` (values can repeat without a cycle; compare node pointers!).
- **Interview Tips:** Be ready for the immediate follow-up: "How do you find the node where the cycle begins?" (Reset one pointer to `head` and advance both by 1 — see F09).
- **Related Concepts:** Linked List Cycle II (LeetCode 142), Find the Duplicate Number (LeetCode 287), Happy Number (LeetCode 202).
