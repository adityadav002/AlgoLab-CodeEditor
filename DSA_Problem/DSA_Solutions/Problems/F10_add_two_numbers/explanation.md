# F10 — Add Two Numbers

## A. Problem Information
- **ID:** F10 (Num ID: 120)
- **Title:** Add Two Numbers
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/add-two-numbers/
- **Topic(s):** Linked Lists
- **Pattern:** P64 · Dummy Node
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `A fake head removes special cases for insert/delete at the head.`
- **Hint / What You Learn:** `Carry handling`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** You are given two non-empty linked lists representing two non-negative integers. The digits are stored in **reverse order**, and each node contains a single digit. Add the two numbers and return the sum as a linked list (also in reverse order).
- **Input:** `ListNode* l1`, `ListNode* l2`.
- **Output:** `ListNode*` — head of the newly constructed sum list.
- **Constraints:**
  - Number of nodes in each list is in $[1, 100]$.
  - $0 \le \text{Node.val} \le 9$.
  - Guaranteed that the list represents a number that does not have leading zeros (except the number `0` itself).
- **Key Observations:**
  - Because digits are in reverse order, the head of each list is the **ones** place — we can add from left to right and propagate `carry` forward!
  - Lists can have up to 100 digits, which far exceeds 64-bit integer limits (`long long`), so converting to an integer and back will overflow. We must add digit by digit.
  - Even after both `l1` and `l2` are exhausted, `carry` might still be `1` (e.g., `99 + 1 = 100`), so the loop must continue while `carry != 0`.

---

## D. Intuition
Perform elementary-school column addition from right to left (which here is simply walking `l1` and `l2` from head to tail). At each position, add the available digits plus the incoming `carry`, write down `sum % 10` as a new node, and pass `sum / 10` as the `carry` to the next position.

---

## E. Optimal Approach
### Digit-by-Digit Addition with Dummy Node
1. Create `ListNode dummy(0)` and `tail = &dummy`, and initialize `carry = 0`.
2. Loop while `l1 != nullptr || l2 != nullptr || carry != 0`:
   - Start with `sum = carry`.
   - If `l1 != nullptr`, add `l1->val` to `sum` and advance `l1`.
   - If `l2 != nullptr`, add `l2->val` to `sum` and advance `l2`.
   - Update `carry = sum / 10`.
   - Append `new ListNode(sum % 10)` to `tail->next` and advance `tail`.
3. Return `dummy.next`.

### Alternatives & Trade-offs
- **In-place reuse of `l1`:** Possible to save node allocations, but mutates input and complicates handling when `l2` is longer than `l1` or when an extra carry node is needed. Creating new nodes is cleaner and standard for this problem.

---

## F. C++ Solution
Uses a dummy head and a single unified loop that handles differing list lengths and any trailing carry.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(\max(n, m))$, where $n$ and $m$ are the lengths of `l1` and `l2`. Each digit position is processed once in $O(1)$ time.
- **Auxiliary Space Complexity:** $O(\max(n, m))$ for the newly allocated output linked list (at most $\max(n, m) + 1$ nodes). Excluding output, extra working space is $O(1)$.
- **Total Space Complexity:** $O(n + m)$ including inputs and output.

---

## H. Dry Run
Input: `l1 = 2 -> 4 -> 3` (342), `l2 = 5 -> 6 -> 4` (465)

| Step | `l1->val` | `l2->val` | Incoming `carry` | `sum` | New Node (`sum % 10`) | Outgoing `carry` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `2` | `5` | `0` | `7` | `7` | `0` |
| 2 | `4` | `6` | `0` | `10` | `0` | `1` |
| 3 | `3` | `4` | `1` | `8` | `8` | `0` |
| End | `null` | `null` | `0` | - | Loop ends | - |

Output: `7 -> 0 -> 8` (807).

---

## I. Edge Cases
1. **Different lengths (`9 -> 9` + `1`):** `l2` becomes `nullptr` after step 1; loop continues treating `l2` as `0`.
2. **Trailing carry (`9 -> 9` + `1` = `0 -> 0 -> 1`):** Both `l1` and `l2` become `nullptr`, but `carry == 1` keeps the loop running for one final node `1`.
3. **Both zero (`0` + `0`):** Produces `0` with `carry = 0`.

---

## J. Correctness Explanation
By induction on digit position $k \ge 0$ (representing $10^k$):
- At $k = 0$, incoming `carry` is $0$.
- At position $k$, we compute $\text{sum}_k = d_{1,k} + d_{2,k} + \text{carry}_k$, where missing digits are $0$.
- Since $0 \le d_{1,k}, d_{2,k} \le 9$ and $\text{carry}_k \in \{0, 1\}$, we have $0 \le \text{sum}_k \le 19$.
- Thus $\text{sum}_k \bmod 10$ is the exact $k$-th digit of the sum, and $\lfloor \text{sum}_k / 10 \rfloor \in \{0, 1\}$ is the exact carry into position $k + 1$.
- Continuing until `l1`, `l2`, and `carry` are all exhausted ensures no high-order carry digit is dropped.

---

## K. Additional Learning Information
- **Key Takeaway:** Including `|| carry != 0` directly in the `while` loop condition eliminates a separate `if (carry > 0)` block after the loop.
- **Pattern:** `P64 · Dummy Node`.
- **Common Mistakes:**
  - Attempting to convert the linked lists into `int` or `long long` (overflows for lists of length up to 100!).
  - Forgetting the final carry when `l1` and `l2` have the same length and their most significant digits sum to $\ge 10$.
- **Interview Tips:** Point out why converting to integers fails (100-digit numbers exceed `unsigned long long`), and contrast with Add Two Numbers II (LeetCode 445), where digits are in forward order and require stacks or list reversal.
- **Related Concepts:** Add Two Numbers II (LeetCode 445), Plus One Linked List (LeetCode 369), Add Binary (LeetCode 67).
