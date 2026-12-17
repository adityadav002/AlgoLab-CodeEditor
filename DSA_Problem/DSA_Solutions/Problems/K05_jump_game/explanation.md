# K05 · Jump Game

## A. Problem Information
- **ID:** K05 (Numeric ID: 211)
- **Title:** Jump Game
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/jump-game/
- **Topic(s):** Greedy, Array, Dynamic Programming
- **Pattern:** P121 · Jump Game
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Track the farthest reachable index; BFS-style layers for the minimum number of jumps.
- **What You Learn (Hint/Learning):** Farthest reachable
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given an integer array `nums` of length `n`. You start at index `0`, and each element `nums[i]` represents the maximum jump length you can make forward from index `i`.
- **Output:** Return `true` if you can reach the last index (`n - 1`), or `false` otherwise.
- **Constraints:**
  - `1 <= nums.length <= 10^4`
  - `0 <= nums[i] <= 10^5`
- **Key Observations:**
  - Since `nums[i]` is the *maximum* jump length, from index `i` you can jump to any index in `[i, i + nums[i]]`.
  - Reachability is contiguous: if you can reach index `k`, you can also reach every index `j < k` (because whichever jump reached or passed `k` could have stopped shorter at `j`). Thus, the set of reachable indices always forms a prefix `[0, maxReach]`.

---

## D. Intuition
Instead of exploring all possible jump combinations (which leads to exponential branching or $O(n^2)$ DP), we only need to track a single boundary: `maxReach`, the farthest index reachable so far. As we scan left-to-right, if we ever step onto an index `i > maxReach`, that index is unreachable—meaning we are stuck before `i` and can immediately return `false`. Otherwise, from `i` we can potentially extend `maxReach` to `i + nums[i]`. As soon as `maxReach >= n - 1`, the last index is reachable.

---

## E. Optimal Approach
1. Initialize `maxReach = 0` and `n = nums.size()`.
2. Iterate `i` from `0` to `n - 1`:
   - If `i > maxReach`, index `i` cannot be reached from any earlier index; return `false`.
   - Update `maxReach = max(maxReach, i + nums[i])`.
   - Early exit: if `maxReach >= n - 1`, return `true`.
3. Return `true` after the loop finishes.

**Alternatives & Trade-offs:**
- *Top-Down / Bottom-Up DP:* $O(n^2)$ time and $O(n)$ space, which is too slow for $n = 10^4$ in the worst case compared to $O(n)$ greedy.
- *Backward Greedy:* Start `goal = n - 1` and scan from `n - 2` down to `0`, updating `goal = i` whenever `i + nums[i] >= goal`. Also $O(n)$ time and $O(1)$ space.

---

## F. C++ Solution
The implementation tracks `maxReach` in a single left-to-right pass with an early return once `n - 1` is covered.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/K05_jump_game/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — each index is visited at most once, with $O(1)$ work per step.
- **Auxiliary Space Complexity:** $O(1)$ — only a few integer variables (`n`, `maxReach`, `i`) are used.
- **Total Space Complexity:** $O(n)$ including the input array `nums`, $O(1)$ extra space.

---

## H. Dry Run
Example: `nums = [3, 2, 1, 0, 4]` (`n = 5`)
- Start: `maxReach = 0`
- `i = 0`: `0 <= 0`, `maxReach = max(0, 0 + 3) = 3`. `3 < 4`.
- `i = 1`: `1 <= 3`, `maxReach = max(3, 1 + 2) = 3`. `3 < 4`.
- `i = 2`: `2 <= 3`, `maxReach = max(3, 2 + 1) = 3`. `3 < 4`.
- `i = 3`: `3 <= 3`, `maxReach = max(3, 3 + 0) = 3`. `3 < 4`.
- `i = 4`: `4 > 3` -> cannot reach index 4! Return `false`.

Example 2: `nums = [2, 3, 1, 1, 4]` (`n = 5`)
- `i = 0`: `maxReach = max(0, 0 + 2) = 2`.
- `i = 1`: `maxReach = max(2, 1 + 3) = 4 >= 4` -> Return `true`.

---

## I. Edge Cases
- **Single element (`n = 1`):** e.g., `[0]`. Loop at `i = 0`: `0 <= 0`, `maxReach >= 0` (`n - 1 = 0`), returns `true`.
- **Leading zero with `n > 1`:** e.g., `[0, 2, 3]`. At `i = 0`, `maxReach = 0`. At `i = 1`, `1 > 0`, returns `false`.
- **All zeros except last or large jumps:** Handled cleanly without overflow (`i + nums[i] <= 10^4 + 10^5`).

---

## J. Correctness Explanation
**Loop Invariant:** Before processing index `i`, `maxReach` equals $\max_{0 \le j < i} (j + \text{nums}[j])$, provided all indices $0, \dots, i-1$ were reachable.
- *Base case (`i = 0`):* `maxReach = 0`, and index `0` is the starting position (reachable).
- *Inductive step:* If `i <= maxReach`, there is some $j < i$ such that $j + \text{nums}[j] \ge i$, so index `i` is reachable. Updating `maxReach` maintains the invariant for `i + 1`. If `i > maxReach`, no index $j < i$ can reach `i` or beyond, so `n - 1 >= i` is unreachable and returning `false` is exact.

---

## K. Additional Learning Information
- **Key Takeaway:** When jump lengths allow stopping at any intermediate index, reachability collapses to tracking a single maximum-reach frontier.
- **Pattern:** P121 · Jump Game.
- **Common Mistakes:**
  - Returning `false` as soon as `nums[i] == 0`, forgetting that an earlier index might jump *over* the zero.
  - Not checking `i > maxReach` before updating `maxReach`.
- **Interview Tips:** Mention both the forward `maxReach` approach and the backward `goal` shifting approach; explain why reachability is a prefix rather than sparse indices.
- **Related Concepts:** Jump Game II (K06), BFS shortest path on implicit unweighted intervals, Video Stitching, Minimum Number of Taps to Open to Water a Garden.
