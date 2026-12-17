# K06 · Jump Game II

## A. Problem Information
- **ID:** K06 (Numeric ID: 212)
- **Title:** Jump Game II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/jump-game-ii/
- **Topic(s):** Greedy, Array, Dynamic Programming
- **Pattern:** P121 · Jump Game
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Track the farthest reachable index; BFS-style layers for the minimum number of jumps.
- **What You Learn (Hint/Learning):** BFS-like layers
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given a 0-indexed array `nums` of length `n`. Starting at index `0`, each `nums[i]` is the maximum jump length forward from index `i`. You are guaranteed that you can reach `nums[n - 1]`.
- **Output:** Return the minimum number of jumps to reach index `n - 1`.
- **Constraints:**
  - `1 <= nums.length <= 10^4`
  - `0 <= nums[i] <= 1000`
  - It is guaranteed that you can reach `nums[n - 1]`.
- **Key Observations:**
  - Indices reachable in `k` jumps form a contiguous range `(prevEnd, currentEnd]`.
  - Every index in the current BFS layer `[left, currentEnd]` can be evaluated to find the farthest index reachable in `k + 1` jumps.

---

## D. Intuition
Think of the array as levels in a Breadth-First Search (BFS):
- Level `0`: `[0, 0]` (0 jumps).
- Level `1`: all indices reachable in 1 jump from Level `0`.
- Level `k + 1`: all indices up to `farthest = max(i + nums[i])` for `i` in Level `k`.

Because each level is a contiguous interval, we don't need an explicit queue. We just track `currentEnd` (the right boundary of the current jump's layer) and `farthest` (the right boundary of the next jump's layer). Whenever `i` reaches `currentEnd`, we have finished exploring the current layer, so we increment `jumps` and set `currentEnd = farthest`.

---

## E. Optimal Approach
1. Initialize `jumps = 0`, `currentEnd = 0`, `farthest = 0`.
2. Iterate `i` from `0` to `n - 2` (we stop before `n - 1` because if we are already at `n - 1`, no further jump is needed):
   - Update `farthest = max(farthest, i + nums[i])`.
   - If `i == currentEnd`:
     - Increment `jumps`.
     - Set `currentEnd = farthest`.
     - If `currentEnd >= n - 1`, break early.
3. Return `jumps`.

**Alternatives & Trade-offs:**
- *DP:* `dp[i]` = min jumps to reach `i`. Takes $O(n^2)$ time and $O(n)$ space.
- *Explicit BFS:* $O(n)$ if tracking visited frontier, but uses $O(n)$ extra space. The implicit greedy layer approach achieves $O(n)$ time and $O(1)$ space.

---

## F. C++ Solution
Uses two boundary pointers (`currentEnd` and `farthest`) to simulate BFS layers in a single pass.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/K06_jump_game_ii/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — single pass through `0..n-2` with $O(1)$ operations per index.
- **Auxiliary Space Complexity:** $O(1)$ — constant number of integer variables.
- **Total Space Complexity:** $O(n)$ including input `nums`, $O(1)$ extra space.

---

## H. Dry Run
Example: `nums = [2, 3, 1, 1, 4]` (`n = 5`)
- Start: `jumps = 0, currentEnd = 0, farthest = 0`.
- `i = 0`: `farthest = max(0, 0 + 2) = 2`. `i == currentEnd (0)`: `jumps = 1`, `currentEnd = 2`. (`2 < 4`)
- `i = 1`: `farthest = max(2, 1 + 3) = 4`. `i != currentEnd (2)`.
- `i = 2`: `farthest = max(4, 2 + 1) = 4`. `i == currentEnd (2)`: `jumps = 2`, `currentEnd = 4 >= 4` -> break!
- Return `2`.

---

## I. Edge Cases
- **`n = 1`:** e.g., `[0]`. Loop `0 < 0` doesn't run, returns `0` (already at the last index).
- **`n = 2`:** e.g., `[1, 0]`. At `i = 0`, `farthest = 1`, `i == currentEnd`, `jumps = 1`, `currentEnd = 1 >= 1`, breaks and returns `1`.
- **Single huge jump from index 0:** e.g., `[10, 1, 1, 1]`. At `i = 0`, `jumps = 1`, `currentEnd = 10 >= 3`, breaks immediately and returns `1`.

---

## J. Correctness Explanation
**Invariant:** After processing index `i`, `jumps` is the minimum number of jumps to reach any index in `(prevEnd, currentEnd]`, and `farthest` is the maximum index reachable using `jumps + 1` jumps from indices $\le i$.
Since we only increment `jumps` when `i == currentEnd` (meaning we have inspected every possible launch point in the current `jumps`-layer), `farthest` is guaranteed to be the true maximum reach of layer `jumps + 1`. Stopping at `n - 2` ensures we never take an extra unnecessary jump when `currentEnd` already lands on `n - 1`.

---

## K. Additional Learning Information
- **Key Takeaway:** Implicit BFS using interval boundaries (`currentEnd`, `farthest`) turns shortest-path-in-jumps into $O(n)$ time and $O(1)$ space.
- **Pattern:** P121 · Jump Game.
- **Common Mistakes:**
  - Looping up to `n - 1` instead of `n - 2`: if `currentEnd == n - 1`, visiting `i = n - 1` would trigger `i == currentEnd` and add an extra phantom jump!
- **Interview Tips:** Explicitly draw the BFS layers on the array during the interview to show why greedy is optimal.
- **Related Concepts:** Jump Game (K05), Jump Game III (BFS/DFS), Minimum Number of Taps to Open to Water a Garden.
