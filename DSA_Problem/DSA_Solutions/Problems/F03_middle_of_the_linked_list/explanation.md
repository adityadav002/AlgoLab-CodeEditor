# F03 — Middle of the Linked List

## A. Problem Information
- **ID:** F03 (Num ID: 113)
- **Title:** Middle of the Linked List
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/middle-of-the-linked-list/
- **Topic(s):** Linked Lists
- **Pattern:** P22 · Fast & Slow Pointers
- **Difficulty:** Easy

---

## B. Original Information from Excel
- **Approach:** `Fast moves 2, slow moves 1: finds the middle or meets inside a cycle. Guard null on fast and fast.next.`
- **Hint / What You Learn:** `Fast/slow`
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given the `head` of a singly linked list, return the middle node. If there are two middle nodes (i.e., even length), return the **second** middle node.
- **Input:** `ListNode* head` — non-empty singly linked list.
- **Output:** `ListNode*` — pointer to the middle node.
- **Constraints:**
  - Number of nodes $n \in [1, 100]$.
  - $1 \le \text{Node.val} \le 100$.
- **Key Observations:**
  - Since we do not know the length $n$ in advance, a naive approach would count nodes in pass 1 and walk $n/2$ steps in pass 2.
  - Using two pointers moving at speeds $1$ and $2$ finds the middle in a single pass.

---

## D. Intuition
If two runners start at the same line and one runs twice as fast as the other, when the fast runner reaches the finish line, the slow runner will be exactly halfway through the race.

---

## E. Optimal Approach
### Fast & Slow Pointers
1. Initialize `slow = head` and `fast = head`.
2. Loop while `fast != nullptr && fast->next != nullptr`:
   - `slow = slow->next` (1 step)
   - `fast = fast->next->next` (2 steps)
3. Return `slow`.

### Alternatives & Trade-offs
- **Two-pass length counting:** Count $n$, then advance `head` by $\lfloor n / 2 \rfloor$ steps. Also $O(n)$ time and $O(1)$ space, but requires traversing the list 1.5 times instead of once.

---

## F. C++ Solution
Uses the standard tortoise-and-hare pointer loop with null guards on both `fast` and `fast->next`.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes. `fast` traverses the list in $\lfloor n / 2 \rfloor$ iterations.
- **Auxiliary Space Complexity:** $O(1)$, using only two pointers (`slow` and `fast`).
- **Total Space Complexity:** $O(n)$ including the input list ($O(1)$ extra).

---

## H. Dry Run
### Odd Length: `1 -> 2 -> 3 -> 4 -> 5 -> null`
- Init: `slow = 1`, `fast = 1`
- Iter 1: `slow = 2`, `fast = 3`
- Iter 2: `slow = 3`, `fast = 5`
- Check: `fast->next` is `null` -> loop terminates. Return `slow = 3`.

### Even Length: `1 -> 2 -> 3 -> 4 -> 5 -> 6 -> null`
- Init: `slow = 1`, `fast = 1`
- Iter 1: `slow = 2`, `fast = 3`
- Iter 2: `slow = 3`, `fast = 5`
- Iter 3: `slow = 4`, `fast = null`
- Check: `fast` is `null` -> loop terminates. Return `slow = 4` (second middle).

---

## I. Edge Cases
1. **Single node (`1 -> null`):** `fast->next == nullptr`, loop does not run, returns `1`.
2. **Two nodes (`1 -> 2 -> null`):** One iteration moves `slow = 2`, `fast = nullptr`, returns `2` (second middle).
3. **Empty list (`nullptr`):** Although constraints say $n \ge 1$, the loop guard `fast != nullptr` safely returns `nullptr`.

---

## J. Correctness Explanation
After $k$ iterations of the loop (0-indexed nodes $0, 1, \dots, n-1$):
- `slow` is at index $k$.
- `fast` is at index $2k$.

The loop stops when $2k \ge n - 1$ (either $2k = n - 1$ if $n$ is odd, or $2k = n$ if $n$ is even):
- If $n$ is odd ($n = 2m + 1$): $2k = 2m \implies k = m = \lfloor n / 2 \rfloor$ (the exact middle).
- If $n$ is even ($n = 2m$): $2k = 2m \implies k = m = n / 2$ (the second middle node, 0-indexed).

---

## K. Additional Learning Information
- **Key Takeaway:** Starting `slow = head, fast = head` with `while (fast && fast->next)` returns the **second** middle for even-length lists. If you ever need the **first** middle (e.g., for splitting a list in Merge Sort), start `fast = head->next` or use `while (fast->next && fast->next->next)`.
- **Pattern:** `P22 · Fast & Slow Pointers`.
- **Common Mistakes:**
  - Checking `fast->next != nullptr` before `fast != nullptr`, which causes a null-pointer dereference when `fast` becomes `nullptr`.
- **Interview Tips:** Clarify with the interviewer whether even-length lists should return the first or second middle node, as different problems (like Merge Sort vs. LeetCode 876) expect different halves.
- **Related Concepts:** Delete the Middle Node of a Linked List (LeetCode 2095), Palindrome Linked List (LeetCode 234), Sort List (LeetCode 148).
