# G02 · Implement Queue using Stacks

## A. Problem Information
- **Problem ID:** G02
- **Title:** Implement Queue using Stacks
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/implement-queue-using-stacks/
- **Topic(s):** G Stack and Queue
- **Pattern:** P76 · Queue <-> Stack Conversions
- **Difficulty:** Easy

## B. Original Information from Excel
- **Approach:** Two stacks with amortised transfer; or rotate the queue after each push.
- **Hint / What You Learn:** Amortized transfer
- **Complexity:** amortised O(1)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Implement a First-In, First-Out (FIFO) queue using only two stacks. The implemented queue should support all the functions of a normal queue (`push`, `pop`, `peek`, and `empty`).

- **Operations:**
  - `void push(int x)`: Pushes element `x` to the back of the queue.
  - `int pop()`: Removes the element from the front of the queue and returns it.
  - `int peek()`: Returns the element at the front of the queue.
  - `bool empty()`: Returns `true` if the queue is empty, `false` otherwise.
- **Constraints:**
  - $1 \le x \le 9$.
  - At most $100$ calls will be made to `push`, `pop`, `peek`, and `empty`.
  - All calls to `pop` and `peek` are valid (queue is non-empty).
- **Follow-up:** Can you implement the queue such that each operation is **amortized** $O(1)$ time complexity?

## D. Intuition
A stack reverses order when elements are popped and pushed into a second stack. If we keep newly pushed elements in `inStack` and only pour `inStack` into `outStack` when `outStack` becomes empty, then `outStack.top()` is always the oldest element (the front of the queue), and each element is moved between stacks at most once!

## E. Optimal Approach
1. Maintain two stacks: `inStack` (for incoming pushes) and `outStack` (for outgoing pops/peeks).
2. `push(x)`: Push `x` onto `inStack` ($O(1)$).
3. `transferIfNeeded()`: If `outStack` is empty, pop all elements from `inStack` and push them onto `outStack`.
4. `peek()`: Call `transferIfNeeded()`, return `outStack.top()`.
5. `pop()`: Call `transferIfNeeded()`, pop and return `outStack.top()`.
6. `empty()`: Return `inStack.empty() && outStack.empty()`.

**Alternative & Trade-offs:**
- *Eager transfer on `push`:* Pour `s1` to `s2`, push `x`, pour `s2` back to `s1`. Makes `pop`/`peek` worst-case $O(1)$, but every `push` is $O(n)$, so $n$ operations take $O(n^2)$ instead of $O(n)$.

## F. C++ Solution
Uses two `std::stack<int>` instances with lazy amortized transfer.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G02_implement_queue_using_stacks/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:**
  - `push`: $O(1)$ worst-case.
  - `pop` / `peek`: Amortized $O(1)$, worst-case $O(n)$ when `outStack` is empty. By the potential/accounting method, each element is pushed to `inStack` once, transferred to `outStack` at most once, and popped from `outStack` at most once—at most 3 stack operations per element.
  - `empty`: $O(1)$.
- **Auxiliary Space Complexity:** $O(n)$ where $n$ is the number of elements currently in the queue.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
- `push(1)`: `in = [1]`, `out = []`.
- `push(2)`: `in = [1, 2]`, `out = []`.
- `peek()`: `out` is empty -> transfer `in` to `out` -> `in = []`, `out = [2, 1]` (top is `1`). Returns `1`.
- `pop()`: `out` is non-empty -> pops and returns `1`. `out = [2]`.
- `push(3)`: `in = [3]`, `out = [2]`.
- `pop()`: `out` is non-empty -> pops and returns `2`. `out = []`.
- `empty()`: `in = [3]`, `out = []` -> returns `false`.

## I. Edge Cases
- Alternating `push` and `pop`: `transferIfNeeded()` only triggers when `outStack` is empty, never prematurely mixing newer `inStack` elements ahead of older `outStack` elements.
- Repeated `peek()` calls: `outStack` is already non-empty after the first `peek()`, so subsequent `peek()` calls are $O(1)$.

## J. Correctness Explanation
**Invariant:** `outStack` (from top to bottom) followed by `inStack` (from bottom to top) always equals the queue's elements from front to back.
- `push(x)` appends `x` to the top of `inStack`, which is the back of the queue.
- `transferIfNeeded()` only runs when `outStack` is empty, reversing `inStack` onto `outStack` so the oldest element moves to `outStack.top()`, preserving the front-to-back order.

## K. Additional Learning Information
- **Key Takeaway:** Lazy transfer between two stacks is the standard amortized $O(1)$ queue-from-stacks construction.
- **Pattern:** P76 · Queue <-> Stack Conversions.
- **Common Mistakes:** Transferring from `inStack` to `outStack` when `outStack` is *not* empty (which corrupts FIFO order); forgetting to check both stacks in `empty()`.
- **Interview Tips:** Be ready to prove amortized $O(1)$ using the accounting method (each element pays 3 credits: 1 for `inStack.push`, 1 for transfer, 1 for `outStack.pop`).
- **Related Concepts:** Implement Stack using Queues (G03).
