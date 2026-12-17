# H12 · Generate Parentheses

## A. Problem Information
- **ID:** H12 (Numeric ID: 157)
- **Title:** Generate Parentheses
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/generate-parentheses/
- **Topic(s):** Recursion, Backtracking, String
- **Pattern:** P84 · Choose-Explore-Unchoose (Secondary: P87 · Pruning & Optimisation)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Template: append, recurse, pop. Prune invalid partial states early.
- **What You Learn (Hint / Learning):** Prune with counts
- **Complexity:** exponential
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given `n` pairs of parentheses, write a function to generate all combinations of **well-formed** (valid) parentheses.

- **Input:** `int n` (`1 <= n <= 8`).
- **Output:** `vector<string>` of all valid parenthesis strings of length `2 * n`.
- **Key Observations:**
  - A string of `'('` and `')'` is a valid prefix of a well-formed parenthesis string if and only if at every position:
    1. `openCount <= n`
    2. `closeCount <= openCount`
  - Pruning invalid prefixes early avoids generating all $2^{2n}$ strings and validating them at the leaves.

---

## D. Intuition
Instead of generating all $2^{2n}$ combinations and checking balance at the end, maintain `openCount` (number of `'('` placed so far) and `closeCount` (number of `')'` placed so far). We can append `'('` whenever `openCount < n`, and we can append `')'` whenever `closeCount < openCount`. Every path that reaches length `2 * n` is guaranteed to be valid.

---

## E. Optimal Approach
1. Initialize `result` and `current` (reserved to `2 * n`).
2. Define `backtrack(openCount, closeCount, n, current, result)`:
   - **Base case:** If `current.size() == 2 * n`, push `current` to `result` and return.
   - **Choice 1:** If `openCount < n`, append `'('`, recurse with `(openCount + 1, closeCount)`, then pop.
   - **Choice 2:** If `closeCount < openCount`, append `')'`, recurse with `(openCount, closeCount + 1)`, then pop.
3. Call `backtrack(0, 0, n, current, result)` and return `result`.

---

## F. C++ Solution
Uses count-based pruning (`openCount < n` and `closeCount < openCount`) inside a choose-explore-unchoose recursion so only valid prefixes are ever explored.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H12_generate_parentheses/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O\left(\frac{4^n}{\sqrt{n}}\right)$ (specifically, $n$-th Catalan number $C_n = \frac{1}{n+1}\binom{2n}{n} \sim \frac{4^n}{n\sqrt{\pi n}}$ strings, each of length $2n$, so $O(n \cdot C_n) = O\left(\frac{4^n}{\sqrt{n}}\right)$).
- **Auxiliary Space:** $O(n)$ for the recursion call stack of depth $2n$ and `current` string (excluding the output).
- **Total Space:** $O(n \cdot C_n) = O\left(\frac{4^n}{\sqrt{n}}\right)$ to store all valid strings.

---

## H. Dry Run
Input: `n = 2`

1. `(0, 0, "")`:
   - `open < 2` -> `'('`: `(1, 0, "(")`:
     - `open < 2` -> `'('`: `(2, 0, "((")`:
       - `close < open` -> `')'`: `(2, 1, "(()")`:
         - `close < open` -> `')'`: `(2, 2, "(())")` -> length 4, record `"(())"`.
     - `close < open` -> `')'`: `(1, 1, "()")`:
       - `open < 2` -> `'('`: `(2, 1, "()(")`:
         - `close < open` -> `')'`: `(2, 2, "()()")` -> length 4, record `"()()"`.

Output: `["(())", "()()"]`.

---

## I. Edge Cases
- `n = 1`: Returns `["()"]`.
- `n = 8` (max constraint): $C_8 = 1430$ strings, easily computed in under a millisecond.

---

## J. Correctness Explanation
- **Soundness:** By induction, at every step `0 <= closeCount <= openCount <= n`. Thus no prefix ever has more `')'` than `'('`, and when `current.size() == 2 * n`, `openCount + closeCount == 2 * n` together with `closeCount <= openCount <= n` forces `openCount == closeCount == n`. Every generated string is well-formed.
- **Completeness:** Any well-formed string of length $2n$ satisfies `closeCount <= openCount <= n` at every prefix, so its path is never pruned.

---

## K. Additional Learning Information
- **Key Takeaway:** Pruning with state counts (`openCount < n`, `closeCount < openCount`) restricts the search space to valid prefixes only, reducing work from $2^{2n}$ to Catalan-bounded paths.
- **Pattern:** P84 · Choose-Explore-Unchoose, P87 · Pruning & Optimisation.
- **Common Mistakes:**
  - Checking `closeCount < n` instead of `closeCount < openCount`, which generates invalid strings like `")("`.
- **Interview Tips:** Mention the Catalan number $C_n$ when analyzing the complexity—interviewers love seeing exact combinatorial bounds here.
- **Related Concepts:** Valid Parentheses (LeetCode 20), Longest Valid Parentheses (LeetCode 32), Catalan Numbers.
