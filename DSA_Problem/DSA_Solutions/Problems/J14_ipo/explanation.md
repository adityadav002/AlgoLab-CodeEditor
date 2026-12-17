# J14 · IPO

## A. Problem Information
- **ID:** J14
- **Title:** IPO
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/ipo/
- **Topic(s):** Heap / Priority Queue, Greedy, Sorting
- **Pattern:** P115 · Heap-Based Greedy
- **Difficulty:** Hard (Level: Advanced)

## B. Original Information from Excel
- **Approach:** Always take the best available option via a heap (most frequent, max profit...).
- **What You Learn (Hint / Learning):** Sort + heap greedy
- **Complexity:** O(n log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
You can complete at most `k` distinct projects. Starting with initial capital `w`, project `i` requires at least `capital[i]` to start and yields `profits[i]` pure profit (which is added to your capital). Maximize your final capital after at most `k` projects.

- **Input:** `int k`, `int w`, `vector<int>& profits`, `vector<int>& capital`.
- **Output:** `int` — maximum achievable capital.
- **Constraints:**
  - `1 <= k <= 10^5`
  - `0 <= w <= 10^9`
  - `n == profits.length == capital.length`, `1 <= n <= 10^5`
  - `0 <= profits[i] <= 10^4`
  - `0 <= capital[i] <= 10^9`
- **Key Observations:**
  - Profits are non-negative (`>= 0`), so completing a project never decreases your capital.
  - Any project that becomes affordable stays affordable forever.

## D. Intuition
At any step, we have a pool of projects whose `capital[i] <= currentCapital`. Since all profits are non-negative and we only get `k` picks, we should always pick the **most profitable** project among all currently affordable ones. As our capital grows, more projects unlock. Sorting projects by `capital` ascending lets us unlock them in a single left-to-right sweep, while a max-heap of unlocked profits always gives us the best available pick.

## E. Optimal Approach
1. Pair each project as `(capital[i], profits[i])` and sort by `capital` ascending.
2. Maintain a max-heap `maxProfitHeap` of profits of currently affordable projects, and a pointer `idx = 0`.
3. Repeat up to `k` times:
   - Advance `idx` while `idx < n && projects[idx].first <= currentCapital`, pushing `projects[idx].second` into `maxProfitHeap`.
   - If `maxProfitHeap` is empty, no more projects can be afforded — `break`.
   - Add `maxProfitHeap.top()` to `currentCapital` and pop it.
4. Return `currentCapital`.

## F. C++ Solution
Pairs `(capital[i], profits[i])`, sorts by required capital, and uses `std::priority_queue<int>` to greedily pick the highest-profit affordable project up to `k` times.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/J14_ipo/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n + k \log n)$ (or $O(n \log n)$ since at most $\min(k, n)$ pops occur and each project is pushed at most once). Sorting takes $O(n \log n)$ and heap operations take $O(\min(k, n) \log n)$.
- **Auxiliary Space Complexity:** $O(n)$ for the `projects` vector and `maxProfitHeap`.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
Input: `k = 2, w = 0, profits = [1, 2, 3], capital = [0, 1, 1]`
1. Sorted `projects`: `[(0, 1), (1, 2), (1, 3)]`. `currentCapital = 0`.
2. Iteration 1: Push `(0, 1)` -> `heap = [1]`. Pop `1` -> `currentCapital = 1`.
3. Iteration 2: Push `(1, 2), (1, 3)` -> `heap = [3, 2]`. Pop `3` -> `currentCapital = 4`.
Return `4`.

## I. Edge Cases
- **No project affordable initially (`w < min(capital)`):** `maxProfitHeap` is empty on iteration 1 -> breaks immediately, returns `w`.
- **`k > n`:** After all `n` projects are taken, `maxProfitHeap` becomes empty and the loop breaks early.
- **Zero-profit projects:** Still valid if affordable, though higher-profit ones are chosen first.

## J. Correctness Explanation
Because `profits[i] >= 0`, taking any project monotonically increases `currentCapital`, which monotonically expands the set of affordable projects. By an exchange argument: if an optimal schedule does not pick the maximum-profit project `p*` available at step `t`, then either `p*` is never picked (replacing any later pick with `p*` strictly or weakly increases profit without hurting affordability) or `p*` is picked later (swapping `p*` to step `t` only increases capital earlier, keeping all intermediate projects affordable).

## K. Additional Learning Information
- **Key Takeaway:** Whenever choices unlock monotonically as a resource grows, sort by unlock threshold and use a heap to pick the best unlocked option.
- **Pattern:** P115 · Heap-Based Greedy.
- **Common Mistakes:**
  - Re-scanning all `n` projects on each of the `k` steps ($O(nk)$ TLE).
  - Using `k` without breaking when the heap is empty.
- **Interview Tips:** Highlight why `profits[i] >= 0` is essential for the greedy exchange argument (if profits could be negative, you might never want to take a project).
- **Related Concepts:** Course Schedule III (J15), Maximum Performance of a Team.
