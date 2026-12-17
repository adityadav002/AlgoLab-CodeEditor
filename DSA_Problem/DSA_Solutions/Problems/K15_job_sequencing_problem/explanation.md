# K15 · Job Sequencing Problem

## A. Problem Information
- **ID:** K15
- **Title:** Job Sequencing Problem
- **Platform:** GfG
- **URL:** https://www.google.com/search?q=Job%20Sequencing%20Problem%20geeksforgeeks
- **Topic(s):** Greedy, Sorting, Heap / Disjoint Set Union
- **Pattern:** P124 · Job Sequencing
- **Difficulty:** Medium (Excel Level: Medium)

---

## B. Original Information from Excel
- **Approach:** Sort by profit desc; put each job in the latest free slot <= its deadline (DSU optional).
- **Hint / What You Learn:** Deadline slots
- **Expected Complexity:** O(n log n)
- **Link Note:** GfG: link is a search - open the GfG result
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
We are given `n` jobs, where job `i` has:
- a `deadline[i]` (1-indexed latest time slot by which the job must finish), and
- a `profit[i]` earned if the job is completed on or before its deadline.

Each job takes **1 unit of time**, and only **one job** can be executed at any time slot. We want to select a subset of jobs that can all be scheduled within their deadlines such that:
1. The **total profit** is maximized.
2. We return `{count_of_jobs, max_total_profit}`.

**Input:** `vector<int>& deadline`, `vector<int>& profit` of equal length `n`.  
**Output:** `vector<int>` of size 2: `{jobs_done, total_profit}`.

**Key Observations:**
- Since every job takes unit time, a set of `k` jobs with deadlines `d_1 <= d_2 <= ... <= d_k` is feasible if and only if `d_i >= i` for all `1 <= i <= k` (Hall's condition / EDF feasibility).
- If we process jobs in increasing order of deadline, at most `d` jobs can be kept among all jobs seen so far with deadline `<= d`.

---

## D. Intuition
There are two classic greedy views:
1. **Profit-first with latest-free-slot (DSU):** Sort jobs by profit descending. For each job, place it in the latest unoccupied slot `<= deadline[i]`. Using a Disjoint Set Union (DSU) `find(slot)` structure makes slot lookup near $O(1)$ amortized, yielding $O(n \log n)$ time.
2. **Deadline-first with Min-Heap (Regret / Exchange Greedy):** Sort jobs by deadline ascending. Maintain a min-heap of the profits of the jobs currently scheduled. When considering a job with deadline `d` and profit `p`:
   - If we have fewer than `d` jobs scheduled so far, there is room to schedule it directly (`heap.push(p)`).
   - Otherwise, we already have `d` jobs scheduled (all with deadlines `<= d`). If `p` is strictly larger than the smallest profit in the heap, we drop that least-profitable job and take `p` instead.

The Min-Heap approach avoids allocating an array of size `max(deadline)` and achieves clean $O(n \log n)$ time and $O(n)$ space regardless of deadline magnitude.

---

## E. Optimal Approach
1. Pair each job as `(deadline[i], profit[i])` and sort the pairs in ascending order of `deadline`.
2. Initialize an empty min-heap `minHeap` storing `int` profits.
3. For each `(d, p)` in sorted order:
   - If `minHeap.size() < d`: push `p` into `minHeap`.
   - Else if `!minHeap.empty() && minHeap.top() < p`: pop the minimum profit and push `p`.
4. After processing all jobs, `countJobs = minHeap.size()` and `totalProfit` is the sum of all elements remaining in `minHeap`.
5. Return `{countJobs, totalProfit}`.

**Trade-off vs. DSU Slot-Finding:**
- Both run in $O(n \log n)$ time.
- DSU uses $O(n + D)$ space (where $D = \max(\text{deadline})$), whereas the Min-Heap uses $O(n)$ space even if $D$ is huge.

---

## F. C++ Solution
Implemented in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/K15_job_sequencing_problem/solution.cpp).
It pairs deadlines with profits, sorts by deadline, maintains a `std::priority_queue` min-heap to greedily keep the most profitable feasible subset, and accumulates the profit in a `long long` before returning `{countJobs, static_cast<int>(totalProfit)}`.

---

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ — sorting `n` jobs takes $O(n \log n)$, and each of the `n` jobs performs at most one push and one pop on a heap of size at most `n`, taking $O(\log n)$ each.
- **Auxiliary Space:** $O(n)$ — for the `jobs` vector and `minHeap`.
- **Total Space:** $O(n)$ including input references.

---

## H. Dry Run
Suppose `deadline = [2, 1, 2, 1, 1]`, `profit = [100, 19, 27, 25, 15]`.
1. Pairs sorted by deadline: `(1, 19), (1, 25), (1, 15), (2, 100), (2, 27)`.
2. `(1, 19)`: `heap.size() == 0 < 1` -> push `19`. Heap: `[19]`.
3. `(1, 25)`: `heap.size() == 1 == 1`, `top() = 19 < 25` -> pop `19`, push `25`. Heap: `[25]`.
4. `(1, 15)`: `heap.size() == 1 == 1`, `top() = 25 >= 15` -> skip. Heap: `[25]`.
5. `(2, 100)`: `heap.size() == 1 < 2` -> push `100`. Heap: `[25, 100]`.
6. `(2, 27)`: `heap.size() == 2 == 2`, `top() = 25 < 27` -> pop `25`, push `27`. Heap: `[27, 100]`.
7. Result: `countJobs = 2`, `totalProfit = 27 + 100 = 127` -> `{2, 127}`.

---

## I. Edge Cases
- **All deadlines equal to 1:** Only the single highest-profit job is selected.
- **Empty input (`n = 0`):** Returns `{0, 0}`.
- **Large deadlines (`deadline[i] > n`):** All jobs fit without eviction; min-heap handles this naturally without allocating a huge slot array.
- **Duplicate profits / deadlines:** Handled deterministically without affecting optimality.

---

## J. Correctness Explanation
By Earliest Deadline First (EDF), any subset of jobs `S` is schedulable iff for every deadline `d`, the number of jobs in `S` with deadline `<= d` is at most `d`. When processing jobs in non-decreasing deadline order, the invariant holds that `minHeap` always contains a feasible subset of maximum possible total profit (and maximum cardinality) among the prefix processed so far. Whenever capacity `d` is full, replacing the minimum-profit job in `minHeap` with a strictly more profitable job `p` preserves feasibility (since the new job's deadline `d` is `>=` all deadlines currently in `minHeap`) and strictly increases total profit.

---

## K. Additional Learning Information
- **Key Takeaway:** Deadline scheduling with unit-time jobs can be solved either by sorting by profit descending + DSU slots, or by sorting by deadline ascending + a min-heap for regret/replacement.
- **Pattern:** P124 · Job Sequencing (Greedy Exchange Argument).
- **Common Mistakes:**
  - Sorting by profit descending and scanning slots linearly in $O(n \cdot D)$, which TLEs when $n, D \le 10^5$.
  - Using `deadline[i] > 0` without guarding against `deadline[i] == 0` (the min-heap check `minHeap.size() < d` naturally skips `d <= 0`).
- **Interview Tips:** Mention both the DSU slot-placement approach and the min-heap exchange approach; interviewers love seeing why EDF + min-heap works without extra slot memory.
- **Related Concepts:** Course Schedule III (LeetCode 630), Maximum Number of Events That Can Be Attended (LeetCode 1353), Matroid Theory.
