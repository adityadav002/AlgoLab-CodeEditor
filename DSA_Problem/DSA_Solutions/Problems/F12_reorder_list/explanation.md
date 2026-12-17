# F12 · Reorder List

## A. Problem Information
- **Problem ID:** F12
- **Title:** Reorder List
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/reorder-list/
- **Topic(s):** F Linked Lists
- **Pattern:** P65 · List Reordering (with P22 · Fast & Slow Pointers, P60 · Linked List Reversal)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Find the middle, reverse the second half, then interleave or compare.
- **Hint / What You Learn:** Combine three techniques
- **Complexity:** O(n), O(1)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given the `head` of a singly linked list $L_0 \to L_1 \to \dots \to L_{n-1} \to L_n$, reorder it in-place to:
$$L_0 \to L_n \to L_1 \to L_{n-1} \to L_2 \to L_{n-2} \to \dots$$
You may not modify the values in the list's nodes; only nodes themselves may be changed.

- **Input:** `head` (`ListNode*`).
- **Output:** `void` (modifies list in-place).
- **Constraints:**
  - Number of nodes $n \in [1, 5 \times 10^4]$.
  - $1 \le \text{Node.val} \le 1000$.
- **Key Observations:**
  - The reordered list alternates between nodes from the front half (left-to-right) and nodes from the back half (right-to-left).
  - Splitting at the middle and reversing the second half converts "right-to-left" into a standard forward traversal.

## D. Intuition
A singly linked list cannot be traversed backwards. If we split the list into two halves—first half $L_0 \dots L_{\lfloor n/2 \rfloor}$ and second half $L_{\lfloor n/2 \rfloor + 1} \dots L_n$—and reverse the second half, then both halves can be traversed forward simultaneously and zipped together node by node.

## E. Optimal Approach
1. **Base Case:** If `head` has fewer than 3 nodes, it is already reordered; return.
2. **Find Middle (Fast & Slow Pointers):** Start `slow = head`, `fast = head`. Advance `slow` by 1 and `fast` by 2 while `fast->next && fast->next->next`. `slow` stops at the last node of the first half.
3. **Split & Reverse Second Half:** Set `second = slow->next` and `slow->next = nullptr`. Reverse `second` in-place using standard `prev/curr/nextNode`.
4. **Interleave:** Traverse `first = head` and `second` while `second != nullptr`:
   - Save `nextFirst = first->next`, `nextSecond = second->next`.
   - Link `first->next = second` and `second->next = nextFirst`.
   - Advance `first = nextFirst`, `second = nextSecond`.

**Alternative & Trade-offs:**
- *Vector/Deque of pointers:* Store all node pointers in an array and use two indices `i = 0, j = n - 1` to relink. Simple, but uses $O(n)$ extra space instead of $O(1)$.

## F. C++ Solution
Combines fast/slow middle finding, in-place reversal, and two-list interleaving in $O(1)$ extra space.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/F12_reorder_list/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — Finding the middle takes $O(n/2)$, reversing the second half takes $O(n/2)$, and interleaving takes $O(n/2)$.
- **Auxiliary Space Complexity:** $O(1)$ — Only pointer variables are used.
- **Total Space Complexity:** $O(n)$ including the input linked list.

## H. Dry Run
List: `1 -> 2 -> 3 -> 4 -> 5`.
1. **Middle:** `slow` stops at `3` (`fast` at `5`).
2. **Split:** `first = 1 -> 2 -> 3`, `second = 4 -> 5`.
3. **Reverse `second`:** `second = 5 -> 4`.
4. **Interleave:**
   - Step 1: `1 -> 5 -> 2`, `first = 2`, `second = 4`.
   - Step 2: `2 -> 4 -> 3`, `first = 3`, `second = nullptr`.
   - Result: `1 -> 5 -> 2 -> 4 -> 3`.

## I. Edge Cases
- $n = 1, 2$: Returned immediately without modification.
- Even $n$ (e.g., `1 -> 2 -> 3 -> 4`): `slow` stops at `2`; `first = 1 -> 2`, `second = 4 -> 3`; interleaving produces `1 -> 4 -> 2 -> 3`.
- Odd $n$: `first` has one more node than `second`; loop condition `while (second)` naturally leaves the extra middle node at the tail.

## J. Correctness Explanation
By choosing `while (fast->next && fast->next->next)`, `first` has length $\lceil n/2 \rceil$ and `second` has length $\lfloor n/2 \rfloor$, so `first.length >= second.length` and `first.length - second.length <= 1`. Reversing `second` places $L_n, L_{n-1}, \dots$ in order. Each interleaving step consumes one node from `first` and one from `second` and preserves `second->next = nextFirst`, ensuring the remaining tail of `first` (at most 1 node when $n$ is odd) stays properly terminated with `nullptr`.

## K. Additional Learning Information
- **Key Takeaway:** Many complex linked list transformations decompose into three primitives: find middle, reverse, and merge/interleave.
- **Pattern:** P65 · List Reordering.
- **Common Mistakes:** Forgetting `slow->next = nullptr` (creating a cycle during interleaving); stopping `slow` one node too late on even-length lists.
- **Interview Tips:** Explicitly state the three sub-problems before coding; it shows structured thinking.
- **Related Concepts:** Palindrome Linked List (uses the exact same find-middle + reverse-second-half setup).
