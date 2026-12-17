# F13 · Sort List

## A. Problem Information
- **Problem ID:** F13
- **Title:** Sort List
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/sort-list/
- **Topic(s):** F Linked Lists
- **Pattern:** P88 · Divide and Conquer (with P62 · Merge Two Lists)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Split, solve halves, combine. Keep the combine step linear.
- **Hint / What You Learn:** Merge sort on lists
- **Complexity:** O(n log n) typical
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given the `head` of a linked list, return the list after sorting it in ascending order.

- **Input:** `head` (`ListNode*`).
- **Output:** `ListNode*` pointing to the sorted list.
- **Constraints:**
  - Number of nodes $n \in [0, 5 \times 10^4]$.
  - $-10^5 \le \text{Node.val} \le 10^5$.
- **Follow-up:** Sort the linked list in $O(n \log n)$ time and $O(1)$ memory (constant space).
- **Key Observations:**
  - Linked lists do not support $O(1)$ random access, making Quicksort/Heapsort awkward, whereas Merge Sort is natural because splitting and merging only require sequential pointer manipulation.
  - Top-down recursive Merge Sort uses $O(\log n)$ call-stack space; bottom-up iterative Merge Sort achieves true $O(1)$ auxiliary space.

## D. Intuition
Instead of recursively dividing the list in half from top to bottom (which uses recursion stack space), we can merge sublists bottom-up: first merge adjacent sublists of size `1` into sorted runs of size `2`, then runs of size `2` into size `4`, and so on, doubling `step` until `step >= n`.

## E. Optimal Approach
1. **Compute Length `n`:** Count nodes in one pass.
2. **Bottom-Up Passes:** For `step = 1, 2, 4, ... < n`:
   - Maintain `prev = &dummy` (tail of the already-merged prefix) and `curr = dummy.next`.
   - While `curr != nullptr`:
     - `left = curr`
     - `right = split(left, step)` (cuts after `step` nodes and returns the remainder)
     - `curr = split(right, step)` (cuts after `step` more nodes and returns the start of the next pair)
     - Merge `left` and `right` into `(mergedHead, mergedTail)`.
     - Attach `prev->next = mergedHead` and advance `prev = mergedTail`.
3. **Return:** `dummy.next`.

**Alternative & Trade-offs:**
- *Top-down Recursive Merge Sort:* Find middle with slow/fast pointers, recurse on left and right, merge. Slightly shorter code, but uses $O(\log n)$ stack space.

## F. C++ Solution
Implements bottom-up iterative Merge Sort with helper functions `split` and `merge` for $O(n \log n)$ time and $O(1)$ auxiliary space.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/F13_sort_list/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ — There are $\lceil \log_2 n \rceil$ outer passes, and each pass processes and merges all $n$ nodes in $O(n)$ total time.
- **Auxiliary Space Complexity:** $O(1)$ — Iterative implementation with no recursion and no extra data structures.
- **Total Space Complexity:** $O(n)$ including the input linked list.

## H. Dry Run
List: `4 -> 2 -> 1 -> 3` ($n = 4$).
- **`step = 1`:**
  - Pair 1: `left = 4`, `right = 2` -> merge -> `2 -> 4`.
  - Pair 2: `left = 1`, `right = 3` -> merge -> `1 -> 3`.
  - List after pass: `2 -> 4 -> 1 -> 3`.
- **`step = 2`:**
  - Pair 1: `left = 2 -> 4`, `right = 1 -> 3` -> merge -> `1 -> 2 -> 3 -> 4`.
  - `curr = nullptr`, pass ends.
- `step = 4 >= n`: loop terminates. Return `1 -> 2 -> 3 -> 4`.

## I. Edge Cases
- Empty list (`nullptr`) or single-node list: early return.
- Duplicate values: `l1->val <= l2->val` keeps sort stable.
- `n` not a power of 2: `split` handles shorter trailing sublists and `right == nullptr` gracefully.

## J. Correctness Explanation
**Invariant:** After the pass with size `step`, the list consists of contiguous sorted runs of length `2 * step` (except possibly the last run, which is also sorted and has length $\le 2 \cdot \text{step}$). By induction on `step` doubling from `1`, once `step >= n`, the entire list is a single sorted run of length $n$.

## K. Additional Learning Information
- **Key Takeaway:** Bottom-up iterative Merge Sort is the gold standard for sorting linked lists when $O(1)$ auxiliary space is required.
- **Pattern:** P88 · Divide and Conquer / P62 · Merge Two Lists.
- **Common Mistakes:** Forgetting to terminate sublists (`head->next = nullptr`) in `split`; forgetting to advance `prev` to `merged.tail` instead of just `merged.head`.
- **Interview Tips:** Mention both top-down ($O(\log n)$ space) and bottom-up ($O(1)$ space) approaches, and implement bottom-up if the interviewer asks for constant space.
- **Related Concepts:** Merge Two Sorted Lists, Merge k Sorted Lists (F15).
