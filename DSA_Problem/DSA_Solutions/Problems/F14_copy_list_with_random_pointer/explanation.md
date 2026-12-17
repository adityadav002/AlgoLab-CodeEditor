# F14 · Copy List with Random Pointer

## A. Problem Information
- **Problem ID:** F14
- **Title:** Copy List with Random Pointer
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/copy-list-with-random-pointer/
- **Topic(s):** F Linked Lists
- **Pattern:** P67 · Deep Copy (Random Pointer)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Map old->new node in two passes, or interleave copies for O(1) space.
- **Hint / What You Learn:** Old -> new map
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a linked list of length $n$ where each node contains an additional `random` pointer that can point to any node in the list or `nullptr`, construct a **deep copy** of the list. None of the pointers in the new list should point to nodes in the original list, and the original list must remain unmodified.

- **Input:** `head` (`Node*`).
- **Output:** `Node*` pointing to the head of the deep-copied list.
- **Constraints:**
  - $0 \le n \le 1000$.
  - $-10^4 \le \text{Node.val} \le 10^4$.
  - `Node.random` is `nullptr` or points to some node in the list.
- **Key Observations:**
  - Copying `next` pointers is straightforward, but `random` can point forward, backward, or to the node itself.
  - We need an $O(1)$ mapping from any original node `orig` to its copy `copy`—either via a hash map (`O(n)` space) or by placing `copy` directly at `orig->next` (`O(1)` auxiliary space).

## D. Intuition
Instead of storing `map[orig] = copy` in an external hash table, we can temporarily weave each `copy` node right after its `orig` node (`orig -> copy -> orig_next -> ...`). Then `orig->random`'s copy is simply `orig->random->next`! Once all `random` pointers are wired, we unweave the two lists, restoring the original list completely.

## E. Optimal Approach
1. **Guard:** If `!head`, return `nullptr`.
2. **Pass 1 (Interleave):** For each `curr`, allocate `copy = new Node(curr->val)`, set `copy->next = curr->next`, and `curr->next = copy`. Advance `curr = copy->next`.
3. **Pass 2 (Wire `random`):** For each `curr`, if `curr->random != nullptr`, set `curr->next->random = curr->random->next`. Advance `curr = curr->next->next`.
4. **Pass 3 (Unweave):** Save `newHead = head->next`. For each `curr`, set `copy = curr->next`, restore `curr->next = copy->next`, and if `copy->next`, set `copy->next = copy->next->next`.
5. **Return:** `newHead`.

**Alternative & Trade-offs:**
- *Hash Map (`unordered_map<Node*, Node*>`):* Two passes—first create all copies in the map, second wire `next` and `random`. Easier to reason about and doesn't temporarily mutate the input list, but uses $O(n)$ auxiliary space.

## F. C++ Solution
Implements the 3-pass interleaving algorithm for $O(n)$ time and $O(1)$ auxiliary space.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/F14_copy_list_with_random_pointer/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — Three linear passes over the list.
- **Auxiliary Space Complexity:** $O(1)$ — Only pointer variables; no hash map or recursion stack.
- **Total Space Complexity:** $O(n)$ for the newly allocated deep-copy nodes.

## H. Dry Run
List: `A(7, random=null) -> B(13, random=A)`.
1. **Pass 1 (Interleave):** `A -> A' -> B -> B' -> null`.
2. **Pass 2 (Random):**
   - `A->random` is `null` -> `A'->random = null`.
   - `B->random` is `A` -> `B'->random = A->next = A'`.
3. **Pass 3 (Unweave):**
   - `A->next = B`, `A'->next = B'`.
   - `B->next = null`, `B'->next = null`.
   - Original: `A -> B`, Copy: `A' -> B'` with `B'->random = A'`.

## I. Edge Cases
- Empty list (`head == nullptr`): Returns `nullptr`.
- Self-loop `random` (`node->random == node`): `curr->random->next` points to `curr->next` (`copy`), so `copy->random = copy` works naturally.
- All `random` pointers `nullptr`: Pass 2 skips all assignments cleanly.

## J. Correctness Explanation
After Pass 1, every original node $u$ satisfies $u.\text{next} = u'$, and $u'.\text{next}$ is the original successor of $u$. Thus in Pass 2, if $u.\text{random} = v$, then $v.\text{next} = v'$, so setting $u'.\text{random} = u.\text{random}.\text{next}$ sets $u'.\text{random} = v'$. In Pass 3, advancing `curr` by `copy->next` (the original next node) restores `curr->next` for every original node and links every `copy->next` to the next copied node's `next` (`copy->next->next`), producing two disjoint, structurally identical lists.

## K. Additional Learning Information
- **Key Takeaway:** Interleaving copies into `next` pointers is a classic trick to encode an `old -> new` bijection in $O(1)$ extra space.
- **Pattern:** P67 · Deep Copy (Random Pointer).
- **Common Mistakes:** Trying to unweave before assigning `random` pointers; forgetting `if (copy->next)` when updating `copy->next = copy->next->next` (null-pointer dereference on the last node).
- **Interview Tips:** If the interviewer forbids even temporary mutation of the input list (e.g., concurrent readers), switch to the `unordered_map<Node*, Node*>` approach.
- **Related Concepts:** Clone Graph (uses `unordered_map<Node*, Node*>` with BFS/DFS).
