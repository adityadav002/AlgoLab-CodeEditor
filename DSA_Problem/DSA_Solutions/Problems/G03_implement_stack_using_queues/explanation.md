# G03 · Implement Stack using Queues

## A. Problem Information
- **Problem ID:** G03
- **Title:** Implement Stack using Queues
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/implement-stack-using-queues/
- **Topic(s):** G Stack and Queue
- **Pattern:** P76 · Queue <-> Stack Conversions
- **Difficulty:** Easy

## B. Original Information from Excel
- **Approach:** Two stacks with amortised transfer; or rotate the queue after each push.
- **Hint / What You Learn:** Rotate after push
- **Complexity:** amortised O(1)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Implement a Last-In, First-Out (LIFO) stack using only queues. The implemented stack should support `push`, `top`, `pop`, and `empty`.

- **Operations:**
  - `void push(int x)`: Pushes element `x` to the top of the stack.
  - `int pop()`: Removes the element on the top of the stack and returns it.
  - `int top()`: Returns the element on the top of the stack.
  - `bool empty()`: Returns `true` if the stack is empty, `false` otherwise.
- **Constraints:**
  - $1 \le x \le 9$.
  - At most $100$ calls will be made to `push`, `pop`, `top`, and `empty`.
  - All calls to `pop` and `top` are valid.
- **Follow-up:** Can you implement the stack using only **one** queue?

## D. Intuition
A queue only exposes its `front` element. If we push a new element `x` to the back of a queue of size `sz`, and then immediately dequeue and re-enqueue the `sz` older elements behind `x`, then `x` moves to the front of the queue! Maintaining this invariant on every `push` makes `pop()` and `top()` trivial $O(1)$ operations.

## E. Optimal Approach
1. Maintain a single `queue<int> q`.
2. `push(x)`:
   - Record `sz = q.size()`.
   - Push `x` to the back of `q`.
   - Loop `sz` times: push `q.front()` to the back of `q` and pop `q`.
3. `pop()`: Save `q.front()`, call `q.pop()`, return saved value.
4. `top()`: Return `q.front()`.
5. `empty()`: Return `q.empty()`.

**Alternative & Trade-offs:**
- *Two queues:* Keep `push` $O(1)$ and move `n - 1` elements to a second queue on `pop`/`top` ($O(n)$ per `pop`/`top`). Single-queue rotation uses less boilerplate and makes `top()` $O(1)$.

## F. C++ Solution
Implements the single-queue rotation approach for $O(1)$ `pop`, `top`, `empty` and $O(n)$ `push`.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G03_implement_stack_using_queues/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:**
  - `push`: $O(n)$ — Rotates `n` existing elements.
  - `pop`, `top`, `empty`: $O(1)$.
- **Auxiliary Space Complexity:** $O(n)$ for the elements stored in `q`.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
- `push(1)`: `sz = 0`, `q = [1]`, 0 rotations -> `q = [1]`.
- `push(2)`: `sz = 1`, `q.push(2)` -> `[1, 2]`, rotate 1 -> `q = [2, 1]`.
- `top()`: returns `q.front()` = `2`.
- `pop()`: returns `2`, `q = [1]`.
- `empty()`: returns `false`.

## I. Edge Cases
- Pushing onto an empty stack (`sz = 0`): Rotation loop runs 0 times.
- Single element in stack: `pop()` leaves `q` empty; `empty()` returns `true`.

## J. Correctness Explanation
**Invariant:** After every operation, `q` stores the stack elements in top-to-bottom order from `q.front()` to `q.back()`.
- *Base:* Empty queue trivially satisfies the invariant.
- *Push(x):* Before rotation, `q` has `[old_top, ..., old_bottom, x]`. Rotating `sz` elements moves `[old_top, ..., old_bottom]` behind `x`, yielding `[x, old_top, ..., old_bottom]`, preserving LIFO order at `q.front()`.
- *Pop():* Removes `q.front()`, leaving `[second_top, ..., old_bottom]`.

## K. Additional Learning Information
- **Key Takeaway:** Unlike Queue-from-Stacks (which achieves amortized $O(1)$), Stack-from-Queues inherently requires $O(n)$ for either `push` or `pop` because a queue cannot reverse order without cycling all elements.
- **Pattern:** P76 · Queue <-> Stack Conversions.
- **Common Mistakes:** Rotating `q.size()` times instead of `q.size() - 1` times after `q.push(x)` (which puts `x` back at the rear).
- **Interview Tips:** Highlight why amortized $O(1)$ is impossible here without a deque, and show the single-queue follow-up right away.
- **Related Concepts:** Implement Queue using Stacks (G02).
