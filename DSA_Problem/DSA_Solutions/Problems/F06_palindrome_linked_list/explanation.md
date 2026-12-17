# F06 — Palindrome Linked List

## A. Problem Information
- **ID:** F06 (Num ID: 116)
- **Title:** Palindrome Linked List
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/palindrome-linked-list/
- **Topic(s):** Linked Lists
- **Pattern:** P65 · List Reordering, P60 · Linked List Reversal
- **Difficulty:** Easy

---

## B. Original Information from Excel
- **Approach:** `Find the middle, reverse the second half, then interleave or compare.`
- **Hint / What You Learn:** `Middle + reverse half`
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given the `head` of a singly linked list, return `true` if it is a palindrome (reads the same forwards and backwards), or `false` otherwise.
- **Input:** `ListNode* head`.
- **Output:** `bool`.
- **Constraints:**
  - Number of nodes $n \in [1, 10^5]$.
  - $0 \le \text{Node.val} \le 9$.
  - Follow-up: Solve in $O(n)$ time and $O(1)$ space.
- **Key Observations:**
  - Copying values into a `vector<int>` and checking with two pointers takes $O(n)$ space.
  - To achieve $O(1)$ space, we can reverse the second half of the linked list in-place, compare both halves, and optionally restore the second half.

---

## D. Intuition
A palindrome is symmetric around its center. Because a singly linked list cannot be traversed backwards, we create backwards links for the second half by reversing it in-place. Then we walk one pointer from the start and one from the end (the head of the reversed second half) and check that every pair of values matches.

---

## E. Optimal Approach
### Find Middle + Reverse Second Half + Restore
1. Handle trivial lists ($0$ or $1$ node) by returning `true`.
2. Use fast & slow pointers (`while (fast->next != nullptr && fast->next->next != nullptr)`) so `slow` stops at the end of the first half.
3. Reverse the list starting at `slow->next` to get `secondHalfHead`.
4. Compare nodes from `head` (`p1`) and `secondHalfHead` (`p2`) while `p2 != nullptr`. If any `p1->val != p2->val`, record `result = false` and break.
5. Restore the original list by reversing `secondHalfHead` again and reattaching to `slow->next`.
6. Return `result`.

### Alternatives & Trade-offs
- **Copy to Array/Vector:** $O(n)$ time, $O(n)$ space. Doesn't mutate the list, even temporarily, but fails the $O(1)$ space follow-up.
- **Recursion:** $O(n)$ time, $O(n)$ call-stack space.

---

## F. C++ Solution
Combines `P22` (fast/slow middle) and `P60` (in-place reversal), and restores the input list before returning.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — finding the middle takes $O(n/2)$, reversing takes $O(n/2)$, comparing takes $O(n/2)$, and restoring takes $O(n/2)$, totaling $O(n)$.
- **Auxiliary Space Complexity:** $O(1)$ — only a constant number of pointers are used.
- **Total Space Complexity:** $O(n)$ including the input list ($O(1)$ extra).

---

## H. Dry Run
Input: `1 -> 2 -> 2 -> 1`

1. **Find middle:** `slow` starts at `1`, `fast` at `1`. One step: `slow = 2` (2nd node), `fast = 2` (3rd node). `fast->next->next == nullptr`, stop. `slow` is at index 1 (`2`).
2. **Reverse second half (`slow->next` = `2 -> 1`):** becomes `1 -> 2 -> nullptr`. `secondHalfHead` points to the last `1`.
3. **Compare:**
   - `p1 = 1`, `p2 = 1`: match! Advance both.
   - `p1 = 2`, `p2 = 2`: match! Advance both.
   - `p2 == nullptr`: loop ends, `result = true`.
4. **Restore:** Reverse `1 -> 2` back to `2 -> 1` and attach to `slow->next`.
5. Return `true`.

---

## I. Edge Cases
1. **Single node (`1`):** Returns `true` immediately.
2. **Two nodes (`1 -> 2`):** `slow` stops at `1`, second half is `2`, `1 != 2`, restores and returns `false`.
3. **Odd length (`1 -> 2 -> 1`):** `slow` stops at `2` (the middle node). Second half is `1`. `p1` (`1`) == `p2` (`1`), `p2` becomes `nullptr`, returns `true` (middle node `2` doesn't need to be compared with anything).

---

## J. Correctness Explanation
- For even length $2k$, `slow` stops at index $k - 1$ (0-indexed). The first half has $k$ nodes $[0 \dots k-1]$ and the second half has $k$ nodes $[k \dots 2k-1]$. Reversing the second half pairs node $i$ with node $2k - 1 - i$ for $0 \le i < k$.
- For odd length $2k + 1$, `slow` stops at index $k$ (the center). The second half has $k$ nodes $[k+1 \dots 2k]$. Comparing while `p2 != nullptr` checks node $i$ against node $2k - i$ for $0 \le i < k$, leaving the center node $k$ unchecked (a node always equals itself).
- Thus all symmetric pairs are verified.

---

## K. Additional Learning Information
- **Key Takeaway:** Restoring the list after reversing the second half is a great engineering habit — callers don't expect a read-only predicate (`isPalindrome`) to permanently scramble their data structure.
- **Pattern:** `P65 · List Reordering` + `P60 · Linked List Reversal`.
- **Common Mistakes:**
  - Using `while (fast && fast->next)` instead of `while (fast->next && fast->next->next)` without adjusting the comparison/splitting logic, which can cause off-by-one errors on even-length lists.
  - Returning early on mismatch without restoring the list (if restoration is desired).
- **Interview Tips:** Mention the trade-off: $O(1)$ space requires temporary in-place mutation (not thread-safe if concurrent readers exist) vs. $O(n)$ space with a vector.
- **Related Concepts:** Reorder List (LeetCode 143 — uses the exact same middle + reverse second half + interleave pattern).
