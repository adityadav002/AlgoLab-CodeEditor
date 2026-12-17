# M06: Decode Ways

## A. Problem Information
- **ID:** M06 (No. 258)
- **Title:** Decode Ways
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/decode-ways/
- **Topic(s):** Dynamic Programming, String
- **Pattern:** P150 · 1D DP
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** Define the state, write the transition from smaller states, set base cases, then optimise space.
- **What You Learn:** Valid 1- and 2-char steps
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
A message containing letters `'A'`-`'Z'` is encoded to numbers `'1'`-`'26'`. Given a string `s` containing only digits, return the number of ways to decode it.

- **Input:** `string s`
- **Output:** `int` — number of valid decodings.
- **Constraints:**
  - `1 <= s.length <= 100`
  - `s` contains only digits and may contain leading zero(s).
  - Answer is guaranteed to fit in a 32-bit integer.
- **Key Observations:**
  1. A single character `s[i]` is valid iff `s[i] != '0'` (`'1'`..`'9'`).
  2. A two-character pair `s[i-1..i]` is valid iff its numeric value is between `10` and `26` inclusive (note: `"06"` is `6`, which is NOT valid!).
  3. If `s[0] == '0'`, no decoding is possible (`0`).

---

## D. Intuition
This is like Climbing Stairs (M01) with conditional 1-step and 2-step transitions:
- You can take a **1-char step** from `i - 1` only if `s[i]` is `'1'`..`'9'`.
- You can take a **2-char step** from `i - 2` only if `s[i-1..i]` forms `'10'`..`'26'`.
If neither is valid (e.g., `"00"` or `"30"`), `curr` becomes `0`.

---

## E. Optimal Approach
1. If `s[0] == '0'`, return `0`.
2. Initialize `prev2 = 1` (empty string has 1 way) and `prev1 = 1` (first non-zero char has 1 way).
3. For `i` from `1` to `n - 1`:
   - `curr = 0`
   - If `s[i] != '0'`, add `prev1` to `curr`.
   - Compute `two_digit = (s[i - 1] - '0') * 10 + (s[i] - '0')`.
   - If `10 <= two_digit <= 26`, add `prev2` to `curr`.
   - Shift: `prev2 = prev1`, `prev1 = curr`.
4. Return `prev1`.

---

## F. C++ Solution
Space-optimized 1D DP scanning `s` left-to-right in `O(n)` time and `O(1)` space.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M06_decode_ways/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(n)` where `n = s.size()` — single pass over `s`.
- **Auxiliary Space:** `O(1)` — only constant integer variables.
- **Total Space:** `O(n)` including input `s`, `O(1)` extra.

---

## H. Dry Run
For `s = "226"`:
- `s[0] = '2' != '0'`. `prev2 = 1, prev1 = 1`.
- `i = 1` (`'2'`):
  - `s[1] != '0'` -> `curr += 1` (`1`).
  - `two_digit = 22` in `[10, 26]` -> `curr += 1` (`2`).
  - `prev2 = 1, prev1 = 2`.
- `i = 2` (`'6'`):
  - `s[2] != '0'` -> `curr += 2` (`2`).
  - `two_digit = 26` in `[10, 26]` -> `curr += 1` (`3`).
  - `prev2 = 2, prev1 = 3`.
- Return `3` (`"BZ"`, `"VF"`, `"BBF"`).

---

## I. Edge Cases
1. **Leading zero (`"06"`):** `s[0] == '0'` -> returns `0`.
2. **Embedded `"0"` (`"10"`, `"20"`):** 1-char step is invalid (`0`), 2-char step is valid (`10`, `20`), so `curr = prev2`.
3. **Invalid `"0"` (`"30"`, `"100"`):** Neither 1-char nor 2-char step is valid, so `curr = 0` and propagates `0` forward.
4. **Single digit (`"0"` -> `0`, `"7"` -> `1`).**

---

## J. Correctness Explanation
By induction on prefix length `k` (`0 <= k <= n`):
`dp[0] = 1` (empty prefix) and `dp[1] = 1` (since `s[0] != '0'`).
For `k >= 2` (ending at index `i = k - 1`), any valid decoding of `s[0..i]` ends with either a 1-digit code `s[i]` (valid iff `s[i] != '0'`, leaving `s[0..i-1]`) or a 2-digit code `s[i-1..i]` (valid iff `10 <= val <= 26`, leaving `s[0..i-2]`). These two cases are disjoint, so summing them gives `dp[k]`.

---

## K. Additional Learning Information
- **Key Takeaway:** Conditional 1-step/2-step DP generalizes Climbing Stairs to string parsing problems.
- **Pattern:** 1D DP (Conditional Steps).
- **Common Mistakes:**
  - Allowing `"06"` as a valid 2-digit code by checking `<= 26` without `>= 10`.
  - Returning `0` early on any `'0'` instead of handling `"10"` and `"20"` properly.
- **Interview Tips:** Walk through `"06"`, `"10"`, and `"30"` to demonstrate zero handling.
- **Related Concepts:** Climbing Stairs (M01), Decode Ways II (with `'*'` wildcard), Word Break.
