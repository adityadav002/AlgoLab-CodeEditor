# M27 · Minimum Number of Work Sessions to Finish the Tasks

## A. Problem Information
- **ID:** M27 (`num_id`: 279)
- **Title:** Minimum Number of Work Sessions to Finish the Tasks
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/minimum-number-of-work-sessions-to-finish-the-tasks/
- **Topic(s):** Dynamic Programming, Bitmask DP, Bit Manipulation
- **Pattern:** P164 · Bitmask DP
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `dp[mask] over subsets when n <= ~20; iterate masks and transitions with bit operations.`
- **Hint / What You Learn:** First bitmask DP
- **Complexity:** `O(2^n * n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
There are `n` tasks assigned to you. The task times are represented as an integer array `tasks` of length `n`, where the `i`-th task takes `tasks[i]` hours to finish. A **work session** is when you work for **at most** `sessionTime` consecutive hours and then take a break.
You should finish the given tasks in a way that satisfies the following conditions:
- If you start a task in a work session, you must complete it in the same work session.
- You can start a new task immediately after finishing the previous one.
- You may complete the tasks in **any order**.

Return the **minimum** number of **work sessions** needed to finish all the tasks.

- **Input:** `tasks` (`1 <= n <= 14`, `1 <= tasks[i] <= 10`), `sessionTime` (`max(tasks[i]) <= sessionTime <= 15`).
- **Output:** Minimum integer number of work sessions.
- **Key Observations:**
  - `n <= 14` strongly signals Bitmask DP (`2^14 = 16,384` states; `n * 2^n ≈ 2.3 * 10^5` operations).
  - Tasks can be completed in any order, so the state only needs to know *which subset* of tasks has been completed (`mask`), not their order.

## D. Intuition
For any subset `mask` of completed tasks, we want to minimize:
1. Primarily, the number of `sessions` used so far.
2. Secondarily (as a tie-breaker), the `used` time in the current (last) session, because a smaller `used` time leaves more room for future tasks.

Thus, `dp[mask]` stores a pair `{sessions, used}` ordered lexicographically.

## E. Optimal Approach
1. Let `total_masks = 1 << n`. Initialize `dp` of size `total_masks` to `{n + 1, 0}` and `dp[0] = {1, 0}` (1 active session with 0 hours used).
2. Iterate `mask` from `0` to `total_masks - 1`:
   - For each task `i` not yet in `mask` (`!(mask & (1 << i))`):
     - If `used + tasks[i] <= sessionTime`, task `i` fits in the current session: `cand = {sessions, used + tasks[i]}`.
     - Otherwise, start a new session for task `i`: `cand = {sessions + 1, tasks[i]}`.
     - Update `dp[mask | (1 << i)] = min(dp[mask | (1 << i)], cand)`.
3. Return `dp[total_masks - 1].first`.

## F. C++ Solution
Uses `vector<pair<int, int>>` of size `1 << n` and standard bit operations to transition in `O(n * 2^n)` time.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M27_minimum_number_of_work_sessions_to_finish_the_tasks/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n * 2^n)`, since there are `2^n` masks and each transitions over at most `n` unset bits.
- **Auxiliary Space Complexity:** `O(2^n)` for the `dp` array.
- **Total Space Complexity:** `O(2^n)`.

## H. Dry Run
Let `tasks = [1, 2, 3]`, `sessionTime = 3`.
- `dp[000] = {1, 0}`
- From `000`:
  - `dp[001] = {1, 1}` (task 0: 1)
  - `dp[010] = {1, 2}` (task 1: 2)
  - `dp[100] = {1, 3}` (task 2: 3)
- From `001` (`{1, 1}`):
  - add task 1 (`1+2 <= 3`) -> `dp[011] = {1, 3}`
  - add task 2 (`1+3 > 3`) -> `dp[101] = {2, 3}`
- From `011` (`{1, 3}`):
  - add task 2 (`3+3 > 3`) -> `dp[111] = {2, 3}`
Result: `dp[111].first = 2`.

## I. Edge Cases
- Single task (`n = 1`): `dp[1] = {1, tasks[0]}`, returns `1`.
- All tasks fit in one session (`sum(tasks) <= sessionTime`): returns `1`.
- Every task equals `sessionTime`: each task forces a new session, returns `n`.

## J. Correctness Explanation
Why is lexicographical minimization of `{sessions, used}` valid (optimal substructure)?
Suppose two schedules for subset `mask` yield `{s1, u1}` and `{s2, u2}` with `{s1, u1} < {s2, u2}`:
- If `s1 < s2`, then `s1 + 1 <= s2`. Even in the worst case where `{s1, u1}` must open a new session for every remaining task while `{s2, u2}` fits one more task into its current session, `{s1, u1}` uses at most `s1 + 1 <= s2` sessions at that step, so `{s1, u1}` can never be worse.
- If `s1 == s2` and `u1 < u2`, any sequence of remaining tasks that fits into `{s2, u2}` also fits into `{s1, u1}` with the same or fewer sessions.
Thus, keeping only the lexicographically minimum `{sessions, used}` per `mask` is exact.

## K. Additional Learning Information
- **Key Takeaway:** Whenever `n <= 15..20` and order doesn't matter (only the subset of items used), Bitmask DP over `1 << n` states is the go-to pattern.
- **Pattern:** P164 · Bitmask DP.
- **Common Mistakes:** Initializing `dp[0] = {0, 0}` and forgetting to handle the first task's session count, or failing to include `used` in the DP state.
- **Interview Tips:** Compare `O(n * 2^n)` with `O(3^n)` submask DP (which enumerates valid single-session submasks); `O(n * 2^n)` is faster for `n = 14` (`2.3e5` vs `4.7e6`).
- **Related Concepts:** Partition to K Equal Sum Subsets, Fair Distribution of Cookies, Traveling Salesperson Problem (TSP).
