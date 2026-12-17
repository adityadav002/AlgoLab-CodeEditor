# G15 · Design Circular Queue

## A. Problem Information
- **ID:** G15
- **Title:** Design Circular Queue
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/design-circular-queue/
- **Topic(s):** G Stack and Queue
- **Pattern:** P77 · Circular Queue / Deque
- **Difficulty:** Medium (Level: Medium)

## B. Original Information from Excel
- **Approach:** Head + size + modulo capacity; track size to tell full from empty.
- **What You Learn (Hint / Learning):** Modulo indexing
- **Complexity:** O(1) per op
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Design a fixed-capacity circular queue (ring buffer) supporting the following operations without using built-in queue data structures:
- `MyCircularQueue(k)`: Initializes the queue with capacity `k`.
- `enQueue(value)`: Inserts an element into the circular queue. Returns `true` if successful, `false` if full.
- `deQueue()`: Deletes the front element from the circular queue. Returns `true` if successful, `false` if empty.
- `Front()`: Gets the front item from the queue, or `-1` if empty.
- `Rear()`: Gets the last item from the queue, or `-1` if empty.
- `isEmpty()`: Checks whether the circular queue is empty.
- `isFull()`: Checks whether the circular queue is full.

**Constraints (LeetCode):**
- `1 <= k <= 1000`
- `0 <= value <= 1000`
- At most `3000` calls will be made to `enQueue`, `deQueue`, `Front`, `Rear`, `isEmpty`, and `isFull`.

**Key Observations:**
- A linear array-based queue wastes space after `deQueue` operations unless elements are shifted (`O(k)`).
- Wrapping indices around modulo `k` reuses freed slots at the front in `O(1)` time.
- With only `head` and `tail` pointers, `head == tail` is ambiguous (could mean empty or full). Tracking `count` (current size) eliminates this ambiguity cleanly.

## D. Intuition
Imagine a circular track of `k` slots numbered `0` to `k - 1`. We maintain `head` (index of the oldest element) and `count` (number of elements currently stored). Knowing `head` and `count`, the next free slot is always `(head + count) % k`, and the most recently added element is at `(head + count - 1) % k`. Removing from the front simply advances `head` by `(head + 1) % k` and decrements `count`.

## E. Optimal Approach
1. Allocate a fixed vector `data` of size `k`, and initialize `head = 0`, `count = 0`, `capacity = k`.
2. **`isEmpty()`**: Return `count == 0`.
3. **`isFull()`**: Return `count == capacity`.
4. **`enQueue(value)`**:
   - If `isFull()`, return `false`.
   - Compute `tail = (head + count) % capacity`.
   - Set `data[tail] = value` and increment `count`.
   - Return `true`.
5. **`deQueue()`**:
   - If `isEmpty()`, return `false`.
   - Advance `head = (head + 1) % capacity` and decrement `count`.
   - Return `true`.
6. **`Front()`**: If `isEmpty()` return `-1`; else return `data[head]`.
7. **`Rear()`**: If `isEmpty()` return `-1`; else return `data[(head + count - 1) % capacity]`.

**Alternative / Trade-offs:**
- Using `head` and `tail` with a dummy slot of size `k + 1` avoids storing `count`, at the cost of 1 extra array slot and slightly trickier wrap-around checks. Tracking `count` is cleaner and less error-prone.

## F. C++ Solution
Uses a fixed-size `std::vector<int>` with `head`, `count`, and `capacity` fields to perform all queue operations in `O(1)` time.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G15_design_circular_queue/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(1)` for every operation (`enQueue`, `deQueue`, `Front`, `Rear`, `isEmpty`, `isFull`), and `O(k)` for the constructor.
- **Auxiliary Space:** `O(k)` for the fixed buffer `data`.
- **Total Space:** `O(k)`.

## H. Dry Run
Suppose `k = 3`:
1. `MyCircularQueue(3)`: `data = [0, 0, 0]`, `head = 0`, `count = 0`.
2. `enQueue(1)`: `tail = (0 + 0) % 3 = 0` -> `data[0] = 1`, `count = 1`. Returns `true`.
3. `enQueue(2)`: `tail = (0 + 1) % 3 = 1` -> `data[1] = 2`, `count = 2`. Returns `true`.
4. `enQueue(3)`: `tail = (0 + 2) % 3 = 2` -> `data[2] = 3`, `count = 3`. Returns `true`.
5. `enQueue(4)`: `isFull()` is `true` -> returns `false`.
6. `Rear()`: `(0 + 3 - 1) % 3 = 2` -> `data[2] = 3`.
7. `deQueue()`: `head = (0 + 1) % 3 = 1`, `count = 2`. Returns `true`.
8. `enQueue(4)`: `tail = (1 + 2) % 3 = 0` -> `data[0] = 4`, `count = 3`. Returns `true`.
9. `Rear()`: `(1 + 3 - 1) % 3 = 0` -> `data[0] = 4`.
10. `Front()`: `data[1] = 2`.

## I. Edge Cases
- **Capacity `k = 1`:** `enQueue`, `Rear`, `Front`, `deQueue` all work because `(head + 1 - 1) % 1 == head`.
- **Calling `Front()` or `Rear()` when empty:** Must return `-1` without accessing out-of-bounds or negative modulo indices.
- **Calling `deQueue()` when empty / `enQueue()` when full:** Must return `false` without mutating `head` or `count`.
- **Wrap-around after multiple `deQueue` and `enQueue` calls:** `(head + count) % capacity` wraps cleanly back to `0..head-1`.

## J. Correctness Explanation
**Invariant:** At all times, `0 <= head < capacity`, `0 <= count <= capacity`, and the `count` active elements in FIFO order reside at indices `(head + 0) % capacity, (head + 1) % capacity, ..., (head + count - 1) % capacity`.
- Initially `count = 0`, so the invariant holds vacuously.
- `enQueue` places the new element at `(head + count) % capacity` and increments `count`, preserving FIFO order and bounds (`count <= capacity`).
- `deQueue` increments `head` modulo `capacity` and decrements `count`, shifting the logical window forward by 1 while keeping all remaining elements in exact FIFO order.

## K. Additional Learning Information
- **Key Takeaway:** Tracking `count` (size) alongside `head` makes circular buffer implementation trivial and bug-free.
- **Pattern:** P77 · Circular Queue / Deque.
- **Common Mistakes:** Confusing full vs. empty when only `head` and `tail` are stored; computing `(head + count - 1) % capacity` when `count == 0` (which would yield `-1 % capacity` in C++ if `isEmpty()` wasn't checked first).
- **Interview Tips:** Mention both the `head + count` approach and the `k + 1` sentinel-slot approach, and note thread-safety considerations (mutex/atomics) if asked about concurrent ring buffers.
- **Related Concepts:** Ring buffer, Circular Deque (LeetCode 641), Producer-Consumer bounded buffer.
