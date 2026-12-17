# G19 · Longest Valid Parentheses

## A. Problem Information
- **ID:** G19
- **Title:** Longest Valid Parentheses
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/longest-valid-parentheses/
- **Topic(s):** G Stack and Queue
- **Pattern:** P73 · Parentheses Matching (Secondary: P150 · 1D DP)
- **Difficulty:** Hard (Level: Advanced)

## B. Original Information from Excel
- **Approach:** Push openers; on a closer the top must match; stack must be empty at the end (or track indices).
- **What You Learn (Hint / Learning):** Index stack vs DP
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a string `s` containing just the characters `'('` and `')'`, return the length of the longest valid (well-formed) parentheses substring.

**Constraints (LeetCode):**
- `0 <= s.length <= 3 * 10^4`
- `s[i]` is `'('` or `')'`.

**Key Observations:**
- A substring is valid if and only if in every prefix `#('(') >= #(')')` and over the whole substring `#('(') == #(')')`.
- A single left-to-right scan with `left` and `right` counters detects all valid substrings where `right` catches up to `left`, resetting whenever `right > left`. However, it misses valid substrings preceded by unmatched `'('` (e.g., `"(()"`).
- Symmetrically, a right-to-left scan catches all valid substrings preceded by extra `'('`, resetting whenever `left > right`.

## D. Intuition
There are three classic `O(n)` approaches:
1. **Index Stack (`O(n)` space):** Keep a stack of unmatched indices, initialized with `-1` as a sentinel boundary. Push `'('` indices; on `')'`, pop. If the stack becomes empty, push the current index as the new invalid boundary; otherwise `i - st.back()` is the length of the longest valid substring ending at `i`.
2. **1D DP (`O(n)` space):** `dp[i]` = longest valid substring ending at `i`.
3. **Two-Pass Counters (`O(1)` space):** Scan left-to-right counting `left` and `right`; whenever `left == right`, update `maxLen = max(maxLen, 2 * right)`, and if `right > left`, reset both to `0`. Then scan right-to-left doing the mirror check (`left > right` resets both). Together, both passes find every maximal valid substring in `O(1)` extra space!

## E. Optimal Approach
1. Initialize `maxLen = 0`.
2. **Left-to-right pass:**
   - `left = 0, right = 0`.
   - For each character in `s`: increment `left` on `'('`, `right` on `')'`.
   - If `left == right`: `maxLen = max(maxLen, 2 * right)`.
   - Else if `right > left`: reset `left = right = 0`.
3. **Right-to-left pass:**
   - `left = 0, right = 0`.
   - For `i = n - 1` down to `0`: increment `left` on `'('`, `right` on `')'`.
   - If `left == right`: `maxLen = max(maxLen, 2 * left)`.
   - Else if `left > right`: reset `left = right = 0`.
4. Return `maxLen`.

**Alternative / Trade-offs:**
- The index stack (`O(n)` time, `O(n)` space) only needs a single pass and is easier to adapt if you need the actual substring boundaries immediately, while the two-pass counter approach achieves optimal `O(1)` auxiliary space.

## F. C++ Solution
Implements the `O(n)` time, `O(1)` auxiliary space two-pass counter algorithm.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G19_longest_valid_parentheses/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)` — two linear scans over `s`.
- **Auxiliary Space:** `O(1)` — only integer counters (`left`, `right`, `maxLen`).
- **Total Space:** `O(n)` for the input string (`O(1)` extra).

## H. Dry Run
`s = "(()"`:
- **Left-to-right:**
  - `i = 0` (`'('`): `left=1, right=0`
  - `i = 1` (`'('`): `left=2, right=0`
  - `i = 2` (`')'`): `left=2, right=1` (`maxLen` stays `0`)
- **Right-to-left:**
  - `i = 2` (`')'`): `left=0, right=1`
  - `i = 1` (`'('`): `left=1, right=1` -> `left == right` -> `maxLen = max(0, 2) = 2`.
  - `i = 0` (`'('`): `left=2, right=1` -> `left > right` -> reset `0, 0`.
- Result: `2`.

## I. Edge Cases
- **Empty string `""`:** Returns `0`.
- **Single character `"("` or `")"`:** Returns `0`.
- **All invalid `"))(("`:** Returns `0`.
- **Entire string valid `"()(()())"`:** Left-to-right reaches `left == right == 4`, returns `8`.

## J. Correctness Explanation
Let `s[a..b]` be a maximal valid parentheses substring.
- Neither `s[a-1]` (if it exists) can be matched with `s[b+1]` nor can `s[a..b]` be extended.
- If `s[a..b]` is preceded by an unmatched `')'` (or start of string), the left-to-right scan resets at `s[a-1]` (or starts at `0`), never has `right > left` inside `s[a..b]`, and hits `left == right` at `b`, recording `b - a + 1`.
- If `s[a..b]` is preceded by an unmatched `'('`, it cannot be followed by an unmatched `')'` (otherwise `s[a-1..b+1]` would be valid, contradicting maximality). Thus `s[a..b]` is followed by an unmatched `'('` or end of string, so the right-to-left scan resets at `b+1` (or starts at `n-1`) and hits `left == right` at `a`, recording `b - a + 1`.
Hence every maximal valid substring is measured in at least one pass.

## K. Additional Learning Information
- **Key Takeaway:** Two symmetric linear scans eliminate the `O(n)` stack/DP array while preserving `O(n)` time.
- **Pattern:** P73 · Parentheses Matching / P150 · 1D DP.
- **Common Mistakes:** Using only a single left-to-right pass (fails on `"(()"`); forgetting to initialize the index stack with `-1` if using the stack approach.
- **Interview Tips:** Present the index stack or DP first if it feels more natural, then mention the two-pass `O(1)` space optimization.
- **Related Concepts:** Valid Parentheses (LeetCode 20), Minimum Remove to Make Valid Parentheses (LeetCode 1249).
