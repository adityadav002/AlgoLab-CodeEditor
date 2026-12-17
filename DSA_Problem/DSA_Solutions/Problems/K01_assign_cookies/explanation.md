# K01 · Assign Cookies

## A. Problem Information
- **ID:** K01
- **Title:** Assign Cookies
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/assign-cookies/
- **Topic(s):** Greedy, Two Pointers, Sorting
- **Pattern:** P126 · Sorting-Based Greedy
- **Difficulty:** Easy (Level: Foundation)

## B. Original Information from Excel
- **Approach:** Find the sort key that makes the local choice safe; test it against a small counterexample.
- **What You Learn (Hint / Learning):** Sort + match
- **Complexity:** O(n log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given children's greed factors `g` and cookie sizes `s`, each child `i` can receive at most one cookie `j` and is content if `s[j] >= g[i]`. Maximize the number of content children.

- **Input:** `vector<int>& g`, `vector<int>& s`.
- **Output:** `int` — maximum number of content children.
- **Constraints:**
  - `1 <= g.length <= 3 * 10^4`
  - `0 <= s.length <= 3 * 10^4`
  - `1 <= g[i], s[j] <= 2^31 - 1`
- **Key Observations:**
  - Giving a huge cookie to a child with small greed wastes capacity that could satisfy a greedier child.
  - Conversely, we should satisfy the least greedy children first using the smallest cookies that can satisfy them.

## D. Intuition
Sort both the children's greed factors `g` and the cookie sizes `s` in non-decreasing order. Consider the least greedy child `g[0]`: if the smallest cookie `s[0]` is too small for `g[0]`, it is too small for *every* child, so we can safely discard `s[0]`. If `s[0] >= g[0]`, assigning `s[0]` to `g[0]` is optimal because no smaller cookie exists to satisfy `g[0]`, and `s[0]` is the smallest cookie we could possibly spend.

## E. Optimal Approach
1. Sort `g` and `s` in ascending order.
2. Use two pointers: `child = 0` and `cookie = 0`.
3. While `child < g.size()` and `cookie < s.size()`:
   - If `s[cookie] >= g[child]`, assign the cookie to `child` (`++child`).
   - Advance `++cookie` (either used or too small for any remaining child).
4. Return `child`.

## F. C++ Solution
Sorts `g` and `s` with `std::sort` and performs a linear two-pointer scan to greedily match the smallest sufficient cookie to the least greedy child.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/K01_assign_cookies/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n + m \log m)$, where $n = |g|$ and $m = |s|$ (sorting dominates the $O(n + m)$ two-pointer pass).
- **Auxiliary Space Complexity:** $O(\log n + \log m)$ for `std::sort`'s recursion stack (or $O(1)$ extra data structures).
- **Total Space Complexity:** $O(n + m)$ including input arrays.

## H. Dry Run
Input: `g = [1, 2, 3]`, `s = [1, 1]`
1. Sorted: `g = [1, 2, 3]`, `s = [1, 1]`. `child = 0, cookie = 0`.
2. `s[0] = 1 >= g[0] = 1` -> match! `child = 1, cookie = 1`.
3. `s[1] = 1 < g[1] = 2` -> too small, `cookie = 2`. Loop ends.
Return `child = 1`.

## I. Edge Cases
- **Empty cookies (`s = []`):** Loop doesn't run, returns `0`.
- **All cookies too small:** `child` stays `0`, returns `0`.
- **More cookies than children:** Loop stops once `child == n`, returning `n`.

## J. Correctness Explanation
By an exchange argument: let `c` be the least greedy child (`g[0]`). If any optimal solution satisfies `k` children, we can assume without loss of generality that it satisfies the `k` least greedy children (replacing any greedier satisfied child with a less greedy unsatisfied child keeps the same cookie valid). Among those `k` children, assigning the smallest cookie `s[j] >= g[0]` to `g[0]` leaves all larger cookies available for the remaining `k - 1` children, which can only help.

## K. Additional Learning Information
- **Key Takeaway:** When matching supply to demand with $\ge$ constraints, sort both arrays ascending and match greedily with two pointers.
- **Pattern:** P126 · Sorting-Based Greedy.
- **Common Mistakes:**
  - Matching largest cookie to least greedy child (wastes large cookies).
  - Using nested loops instead of two pointers ($O(nm)$).
- **Interview Tips:** State the exchange argument clearly: why discarding `s[cookie]` when `s[cookie] < g[child]` is always safe.
- **Related Concepts:** Two Pointers, Maximum Matching in Interval Graphs.
