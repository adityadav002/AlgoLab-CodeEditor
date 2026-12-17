# Plus One

## A. Problem Information
- **ID:** O03
- **Title:** Plus One
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/plus-one/
- **Topic(s):** O Math and Number Theory
- **Pattern:** P188 · Mathematical Observations
- **Difficulty:** Easy (Level: Foundation)

## B. Original Information from Excel
- **Approach:** Look for invariants, digit/carry patterns or factor counts before coding.
- **What You Learn (Hint/Learning):** Carry propagation
- **Complexity:** varies
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
You are given a large integer represented as an integer array `digits`, where each `digits[i]` is the $i$-th digit from most significant to least significant. Increment the large integer by `1` and return the resulting array of digits.

**Constraints:**
- $1 \le \text{digits.length} \le 100$
- $0 \le \text{digits}[i] \le 9$
- `digits` does not contain any leading `0`s.

## D. Intuition
Because `digits` can have up to 100 digits, we cannot convert it into a 64-bit integer. Instead, we simulate elementary school addition of `+ 1` from right to left.

Adding `1` to a digit `< 9` produces no carry, so we can increment it and return immediately. Only a digit equal to `9` wraps around to `0` and propagates a carry of `1` to the left. If every digit was `9` (e.g., `999`), all digits become `0` and we prepend `1` (`1000`).

## E. Optimal Approach
1. Iterate `i` from `n - 1` down to `0`:
   - If `digits[i] < 9`: increment `digits[i]` and return `digits` immediately.
   - Otherwise (`digits[i] == 9`): set `digits[i] = 0` and continue propagating the carry.
2. If the loop finishes without returning, all digits were `9`. Construct a vector of size `n + 1` initialized to `0`, set `result[0] = 1`, and return `result`.

## F. C++ Solution
Simulates right-to-left carry propagation in-place with an early return as soon as a non-`9` digit is encountered.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O03_plus_one/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ in the worst case (when all digits are `9`), and $O(1)$ on average when trailing digits are `< 9`.
- **Auxiliary Space Complexity:** $O(1)$ when at least one digit is `< 9` (modified in-place); $O(n)$ when all digits are `9` to allocate the `(n + 1)`-element result.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
1. `digits = [1, 2, 9]`:
   - `i = 2`: `digits[2] == 9` -> set `digits[2] = 0`.
   - `i = 1`: `digits[1] == 2 < 9` -> `digits[1] = 3`, return `[1, 3, 0]`.
2. `digits = [9, 9]`:
   - `i = 1`: `digits[1] = 0`.
   - `i = 0`: `digits[0] = 0`.
   - Loop ends -> return `[1, 0, 0]`.

## I. Edge Cases
- `digits = [0]`: `0 < 9`, returns `[1]`.
- `digits = [9]`: Returns `[1, 0]`.
- `digits = [9, 9, ..., 9]` (length 100): Returns `1` followed by 100 zeros without integer overflow.

## J. Correctness Explanation
**Invariant:** At the start of iteration `i`, there is an incoming carry of `1` into position `i`, and all positions `> i` have already been finalized to `0` (because they were all `9`). If `digits[i] < 9`, adding the carry `1` produces `digits[i] + 1 <= 9` with carry `0`, so no further digits change and returning `digits` is exact. If the loop terminates, all `n` digits were `9`, so $10^n - 1 + 1 = 10^n$, which is `1` followed by `n` zeros.

## K. Additional Learning Information
- **Key Takeaway:** Carry propagation with early termination handles arbitrary-precision `+ 1` cleanly without integer conversion.
- **Pattern:** Digit-by-digit carry propagation.
- **Common Mistakes:** Trying to convert `digits` to `long long` (overflows when `digits.length > 18`).
- **Interview Tips:** Point out that `vector<int> result(n + 1, 0); result[0] = 1;` is cleaner than `digits.insert(digits.begin(), 1)` (which shifts `n` elements).
- **Related Concepts:** Add Binary (LC 67), Add Two Numbers (LC 2), arbitrary-precision arithmetic.
