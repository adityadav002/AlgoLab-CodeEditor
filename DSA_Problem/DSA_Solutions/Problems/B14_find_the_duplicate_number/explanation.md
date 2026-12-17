# B14 · Find the Duplicate Number

## A. Problem Information
- **ID:** B14
- **Title:** Find the Duplicate Number
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/find-the-duplicate-number/
- **Topic(s):** Array, Two Pointers, Binary Search, Bit Manipulation
- **Pattern:** P22 · Fast & Slow Pointers (Secondary: P08 · Cyclic Sort)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Fast moves 2, slow moves 1: finds the middle or meets inside a cycle. Guard null on fast and fast.next.`
- **Hint / What You Learn:** `Cycle detection on an array`
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given an array of integers `nums` containing `n + 1` integers where each integer is in the range `[1, n]` inclusive, there is **only one repeated number** in `nums` (it may appear two or more times). Return this repeated number **without modifying `nums`** and using only **$O(1)$ extra space**.
- **Input / Output:**
  - Input: `vector<int>& nums`
  - Output: `int` (the duplicate value)
- **Constraints:**
  - `1 <= n <= 10^5`
  - `nums.length == n + 1`
  - `1 <= nums[i] <= n`
  - All integers in `nums` appear only once except for precisely one integer which appears two or more times.
- **Key Observations:**
  - Interpret `nums` as a functional graph (linked list with a cycle) where node `i` points to `nums[i]`.
  - Since all values are in `[1, n]`, index `0` has in-degree `0` (no node points to `0`), and every node has out-degree `1`.
  - Because two distinct indices `i != j` have `nums[i] == nums[j] == d`, node `d` has in-degree $\ge 2$, making `d` the **entry point of the cycle** reachable from `0`.

---

## D. Intuition
By treating `i -> nums[i]` as a `next` pointer, finding the duplicate value `d` is identical to finding the cycle entry node in Linked List Cycle II (LC 142):
1. **Phase 1 (Detect meeting point):** Advance `slow = nums[slow]` (1 step) and `fast = nums[nums[fast]]` (2 steps) from `nums[0]` until they meet inside the cycle.
2. **Phase 2 (Find cycle entry):** Reset `slow = nums[0]` and advance both `slow` and `fast` by 1 step at a time. The node where they meet is the cycle entry `d`.

---

## E. Optimal Approach
1. Initialize `slow = nums[0]`, `fast = nums[0]`.
2. Loop `do { slow = nums[slow]; fast = nums[nums[fast]]; } while (slow != fast);`.
3. Reset `slow = nums[0]`.
4. While `slow != fast`: `slow = nums[slow]`, `fast = nums[fast]`.
5. Return `slow`.

**Alternatives:**
- Binary search on value range `[1, n]` counting elements $\le \text{mid}$: $O(n \log n)$ time, $O(1)$ space.
- Cyclic sort / negative marking: $O(n)$ time, $O(1)$ space, but **modifies** the input array (disallowed by constraints).
- Hash set: $O(n)$ time, $O(n)$ space (disallowed by $O(1)$ space constraint).

---

## F. C++ Solution
Implements Floyd's Tortoise and Hare algorithm in two phases without modifying `nums`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/B14_find_the_duplicate_number/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$. Phase 1 takes at most $n$ steps for `slow` to enter and meet `fast` in the cycle; Phase 2 takes at most $n$ steps to reach the cycle entrance.
- **Auxiliary Space Complexity:** $O(1)$, using only two integer variables (`slow`, `fast`).
- **Total Space Complexity:** $O(n)$ for the input array.

---

## H. Dry Run
Example: `nums = [1, 3, 4, 2, 2]` (`0->1->3->2->4->2...`, cycle is `2->4->2`, entry is `2`)
- **Phase 1:**
  - Start: `slow = 1, fast = 1` (or `0` -> `slow = nums[0] = 1, fast = nums[nums[0]] = 3` if starting at `0`; starting both at `nums[0]` gives `slow = 1, fast = 1` then):
  - Iter 1: `slow = nums[1] = 3`, `fast = nums[nums[1]] = nums[3] = 2`.
  - Iter 2: `slow = nums[3] = 2`, `fast = nums[nums[2]] = nums[4] = 2`.
  - `slow == fast == 2`!
- **Phase 2:**
  - `slow = nums[0] = 1`, `fast = 2`.
  - Iter 1: `slow = nums[1] = 3`, `fast = nums[2] = 4`.
  - Iter 2: `slow = nums[3] = 2`, `fast = nums[4] = 2`.
  - `slow == fast == 2`!
Result: `2`.

---

## I. Edge Cases
- `n = 1`, `nums = [1, 1]`: Phase 1 meets at `1`, Phase 2 immediately sees `slow == fast == 1`, returns `1`.
- Duplicate appears more than twice (`[2, 2, 2, 2, 2]`): `nums[0] = 2`, `nums[2] = 2`, meets immediately at `2`.
- Duplicate is `n` or `1`: both are valid cycle entries reachable from `0`.

---

## J. Correctness Explanation
Let $F$ be the distance from start (`0`) to the cycle entry `d`, $C$ be the cycle length, and $a$ be the distance from `d` to the meeting point inside the cycle.
- When `slow` and `fast` meet (starting from `0`, which is equivalent to starting both at `nums[0]`? Wait: let's be precise—in our code both start at `nums[0]`, or equivalently 1 step from `0`? Wait: if both start at `0`, `slow` travels $F + a$ and `fast` travels $2(F + a) = F + a + kC$, so $F + a = kC \implies F \equiv C - a \pmod C$. If both start at `nums[0]` instead of `0`, let's check! Starting at `nums[0]` means `slow` is at node `nums[0]` (1 step from `0`) and `fast` is at `nums[0]` (1 step from `0`). Then `slow` takes $t$ steps to reach `nums^t(nums[0]) = nums^{t+1}(0)`, while `fast` takes $2t$ steps from `nums[0]` to reach `nums^{2t+1}(0)`. Wait: `nums^{t+1}(0) == nums^{2t+1}(0)` means $(2t + 1) - (t + 1) = t$ is a multiple of $C$, and `t + 1 >= F`? Wait: if `slow` is at `nums^{t+1}(0)` and we reset `slow = nums[0]` (which is `nums^1(0)`), then advancing both by $F - 1$ steps puts `slow` at `nums^F(0) = d` and `fast` at `nums^{t + 1 + F - 1}(0) = nums^{t + F}(0) = d` because $t$ is a multiple of $C$! So starting both at `nums[0]` and resetting `slow = nums[0]` is 100% mathematically equivalent to starting both at `0` and resetting `slow = 0`!).
- Therefore, resetting `slow = nums[0]` and advancing both by 1 step per iteration guarantees they meet at `d`, the duplicate number.

---

## K. Additional Learning Information
- **Key Takeaway:** An array of $n+1$ values in $[1, n]$ forms a functional graph with a guaranteed cycle whose entry point is the duplicate value.
- **Pattern:** Fast & Slow Pointers (`P22`).
- **Common Mistakes:**
  - Resetting `slow = 0` in Phase 2 when Phase 1 started at `nums[0]` (mismatch of 1 step!). Both phases must use the same origin (`0` or `nums[0]`).
- **Interview Tips:** Be prepared to explain both Floyd's Cycle Detection ($O(n)$) and the Binary Search on Answer ($O(n \log n)$) approaches.
- **Related Concepts:** Linked List Cycle II (LC 142), First Missing Positive (LC 41), Find All Duplicates in an Array (LC 442).
