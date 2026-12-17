# F09 — Linked List Cycle II

## A. Problem Information
- **ID:** F09 (Num ID: 119)
- **Title:** Linked List Cycle II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/linked-list-cycle-ii/
- **Topic(s):** Linked Lists
- **Pattern:** P61 · Cycle Detection (Floyd)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Fast/slow meet => cycle. Reset one pointer to head and move both by 1 to find the cycle start.`
- **Hint / What You Learn:** `Why the reset trick works`
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given the `head` of a linked list, return the node where the cycle begins. If there is no cycle, return `nullptr`. Do not modify the linked list.
- **Input:** `ListNode *head`.
- **Output:** `ListNode*` — the entry node of the cycle, or `nullptr`.
- **Constraints:**
  - Number of nodes $n \in [0, 10^4]$.
  - $-10^5 \le \text{Node.val} \le 10^5$.
  - `pos` is `-1` or a valid index in the linked list.
- **Key Observations:**
  - Phase 1 (Floyd's detection) finds a meeting point inside the cycle.
  - Phase 2 resets one pointer to `head` and moves both at speed $1$ until they meet at the cycle entry.

---

## D. Intuition
Why does resetting one pointer to `head` and moving both by $1$ step land them at the cycle start?
Suppose the straight tail before the cycle has length $a$, and the cycle has length $C$. When `slow` and `fast` meet at a distance $b$ past the cycle entry, `fast` has traveled twice as far as `slow`. That extra distance `fast` traveled is an exact multiple of the cycle length $C$. Doing the algebra shows that $a$ is congruent to $C - b$ modulo $C$ — meaning the remaining distance from the meeting point to the cycle entry (plus some full laps) equals the distance $a$ from `head` to the cycle entry!

---

## E. Optimal Approach
### Floyd's Two-Phase Algorithm
1. **Phase 1 (Detect Cycle):** Initialize `slow = head`, `fast = head`. Move `slow` by 1 and `fast` by 2 while `fast != nullptr && fast->next != nullptr`.
   - If the loop ends, there is no cycle; return `nullptr`.
   - If `slow == fast`, proceed to Phase 2.
2. **Phase 2 (Find Cycle Entry):** Initialize `entry = head`. While `entry != slow`:
   - `entry = entry->next`
   - `slow = slow->next`
3. Return `entry`.

### Alternatives & Trade-offs
- **Hash Set:** Store visited `ListNode*` pointers; the first repeated pointer is the cycle start. Takes $O(n)$ time and $O(n)$ space, whereas Floyd's takes $O(1)$ space.

---

## F. C++ Solution
Implements Floyd's two-phase cycle detection and entry-point recovery in $O(1)$ space without modifying the list.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes. Phase 1 takes at most $n$ steps, and Phase 2 takes $a < n$ steps, so total time is $O(n)$.
- **Auxiliary Space Complexity:** $O(1)$, using only pointer variables (`slow`, `fast`, `entry`).
- **Total Space Complexity:** $O(n)$ including the input list ($O(1)$ extra).

---

## H. Dry Run
Input: `3 -> 2 -> 0 -> -4` with `-4 -> 2` ($a = 1$, $C = 3$)
1. **Phase 1:**
   - Init: `slow = 3`, `fast = 3`
   - Step 1: `slow = 2`, `fast = 0`
   - Step 2: `slow = 0`, `fast = 2`
   - Step 3: `slow = -4`, `fast = -4` -> Meet at `-4`!
2. **Phase 2:**
   - `entry = 3`, `slow = -4`
   - Step 1: `entry = 2`, `slow = 2` -> `entry == slow`!
3. Return node `2`.

---

## I. Edge Cases
1. **Empty list (`nullptr`) or single node without cycle:** Phase 1 exits and returns `nullptr`.
2. **Cycle starts at `head` ($a = 0$):** `slow` and `fast` meet at `head`, `entry` starts at `head`, `entry == slow` immediately, returns `head`.
3. **Self-loop at single node:** Returns that node.

---

## J. Correctness Explanation
Let:
- $a$ = distance from `head` to the cycle entry.
- $b$ = distance from the cycle entry to the Phase 1 meeting point ($0 \le b < C$).
- $C$ = length of the cycle.

At the moment `slow` and `fast` meet:
- Distance traveled by `slow`: $d_{\text{slow}} = a + b$.
- Distance traveled by `fast`: $d_{\text{fast}} = a + b + kC$ for some integer $k \ge 1$.
Since `fast` moves twice as fast as `slow`:
$$2(a + b) = a + b + kC \implies a + b = kC \implies a = (k - 1)C + (C - b)$$
In Phase 2, `entry` starts at `head` and walks $a$ steps to reach the cycle entry. Meanwhile, `slow` starts at distance $b$ inside the cycle and also walks $a = (k - 1)C + (C - b)$ steps. Walking $C - b$ steps brings `slow` to the cycle entry, and walking $(k - 1)C$ additional steps brings it right back to the cycle entry. Thus `entry` and `slow` are guaranteed to meet at the cycle entry!

---

## K. Additional Learning Information
- **Key Takeaway:** Memorize the 2-line proof $2(a + b) = a + b + kC \implies a = (k - 1)C + (C - b)$ — interviewers frequently ask *why* the reset trick works.
- **Pattern:** `P61 · Cycle Detection (Floyd)`.
- **Common Mistakes:**
  - Checking `entry == slow` *after* moving them in Phase 2 (fails when the cycle starts at `head`, i.e., $a = 0$!). Always use `while (entry != slow)` so it checks before moving.
- **Interview Tips:** Walk through the mathematical proof clearly; it's one of the best-known proofs in linked list interviews.
- **Related Concepts:** Find the Duplicate Number (LeetCode 287 — treats array indices/values as a linked list and uses this exact algorithm!).
