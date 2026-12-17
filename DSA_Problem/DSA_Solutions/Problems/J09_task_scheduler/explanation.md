# A. Problem Information
- **Problem ID:** J09
- **Title:** Task Scheduler
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/task-scheduler/
- **Topic(s):** J Heap Priority Queue, Greedy, Math
- **Pattern:** P114 · Scheduling with a Heap (Secondary: P126 · Sorting-Based Greedy)
- **Difficulty:** Medium

---

# B. Original Information from Excel
- **Approach:** Sort by start; min-heap of end times/deadlines; reuse or evict as needed.
- **What You Learn:** Heap or formula
- **Complexity:** O(n log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

# C. Problem Understanding
You are given an array of CPU `tasks`, each represented by an uppercase English letter (`'A'` to `'Z'`), and a cooling interval `n`.
Each CPU interval can complete one task or remain **idle**. Tasks can be completed in any order, but there must be at least `n` intervals between two tasks with the **same label**.
Return the **minimum number of CPU intervals** required to complete all tasks.

**Constraints:**
- `1 <= tasks.length <= 10^4`
- `tasks[i]` is an uppercase English letter.
- `0 <= n <= 100`

---

# D. Intuition
The bottleneck is the task(s) with the highest frequency `maxFreq`.
Suppose task `'A'` appears `maxFreq` times. To separate all `'A'`s by at least `n` intervals, we can visualize `maxFreq - 1` full frames of length `n + 1` each:
`[A _ _ ... _] [A _ _ ... _] ... [A _ _ ... _]`
followed by a final partial frame containing `'A'` and any other task that also has frequency `maxFreq` (say `countMax` such tasks).
This skeleton requires `(maxFreq - 1) * (n + 1) + countMax` intervals.
- If there are empty slots left inside those frames, the remaining less-frequent tasks can fill them.
- If there are more tasks than slots (either because `n` is small or there are many distinct tasks), we can expand the frames slightly without needing *any* idle time, so the answer is simply `tasks.size()`.

---

# E. Optimal Approach
1. Count the frequency of each of the 26 uppercase letters in `freq[26]`.
2. Find `maxFreq = max(freq[i])`.
3. Count `countMax`: how many letters have `freq[i] == maxFreq`.
4. Compute `intervals = (maxFreq - 1) * (n + 1) + countMax`.
5. Return `max((int)tasks.size(), intervals)`.

**Alternative (Max-Heap + Cooldown Queue Simulation):**
We can also simulate time step by step using a max-heap of available task counts and a FIFO queue of `(ready_time, remaining_count)` for tasks in cooldown. That runs in `O(T log 26) = O(T)` where `T` is total intervals, whereas the mathematical formula runs in `O(N)` time (`N = tasks.size()`) and `O(1)` space.

---

# F. C++ Solution
Uses the `O(N)` time, `O(1)` space greedy mathematical formula.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/J09_task_scheduler/solution.cpp).

---

# G. Complexity Analysis
- **Time Complexity:** `O(N)` where `N = tasks.size()` — One pass to count frequencies and a constant 26-element pass to count `countMax`.
- **Auxiliary Space Complexity:** `O(1)` — Fixed array of size 26.
- **Total Space Complexity:** `O(N)` including input `tasks`.

---

# H. Dry Run
`tasks = ["A","A","A","B","B","B"]`, `n = 2`
1. `freq['A'] = 3`, `freq['B'] = 3` → `maxFreq = 3`, `countMax = 2`.
2. `intervals = (3 - 1) * (2 + 1) + 2 = 2 * 3 + 2 = 8`.
3. `max(6, 8) = 8` (e.g., `A -> B -> idle -> A -> B -> idle -> A -> B`).

`tasks = ["A","C","A","B","D","B"]`, `n = 1`
1. `maxFreq = 2` (`'A'` and `'B'`), `countMax = 2`.
2. `intervals = (2 - 1) * (1 + 1) + 2 = 4`.
3. `max(6, 4) = 6` (no idle time needed).

---

# I. Edge Cases
- **`n = 0`:** `(maxFreq - 1) * 1 + countMax <= tasks.size()`, so `max` returns `tasks.size()`.
- **Single task (`tasks = ["A"]`, `n = 100`):** `maxFreq = 1, countMax = 1`, `intervals = 0 * 101 + 1 = 1`, returns `1`.
- **All tasks identical (`tasks = ["A","A","A"]`, `n = 2`):** `intervals = 2 * 3 + 1 = 7`, returns `7`.

---

# J. Correctness Explanation
1. **Lower bound:** Any valid schedule must place `maxFreq` occurrences of each of the `countMax` most frequent tasks at distance at least `n + 1` apart. The `maxFreq`-th occurrence of the last such task cannot finish before `(maxFreq - 1) * (n + 1) + countMax`. Also, at least `tasks.size()` intervals are needed to execute all tasks.
2. **Achievability:** If `tasks.size() <= (maxFreq - 1) * (n + 1) + countMax`, filling the `(maxFreq - 1)` gaps of size `n + 1 - countMax` column-by-column with the remaining tasks (each having frequency `<= maxFreq - 1`) guarantees every identical pair is at least `n + 1` apart. If `tasks.size()` is larger, appending extra tasks to the end of the `maxFreq - 1` frames widens every frame beyond `n + 1`, so no idle slots are needed and `tasks.size()` is achievable.

---

# K. Additional Learning Information
- **Key Takeaway:** Always check if a heap-simulation scheduling problem has an `O(N)` closed-form formula driven by the most frequent element.
- **Pattern:** Scheduling with a Heap (`P114`), Sorting-Based Greedy (`P126`).
- **Common Mistakes:**
  - Forgetting `max(tasks.size(), intervals)` when there are more tasks than idle slots.
  - Using `n` instead of `n + 1` as the frame length.
- **Interview Tips:** Present the `O(N)` formula with the frame visualization, and mention the Max-Heap + Cooldown Queue simulation as an alternative if asked to output the actual schedule.
- **Related Concepts:** Reorganize String (LC 767), Rearrange String k Distance Apart (LC 358).
