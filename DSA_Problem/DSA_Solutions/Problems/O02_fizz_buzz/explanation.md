# Fizz Buzz

## A. Problem Information
- **ID:** O02
- **Title:** Fizz Buzz
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/fizz-buzz/
- **Topic(s):** O Math and Number Theory
- **Pattern:** P188 · Mathematical Observations
- **Difficulty:** Easy (Level: Foundation)

## B. Original Information from Excel
- **Approach:** Look for invariants, digit/carry patterns or factor counts before coding.
- **What You Learn (Hint/Learning):** Modulo basics
- **Complexity:** varies
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer `n`, return a 1-indexed string array `answer` of length `n` where for each `1 <= i <= n`:
- `answer[i - 1] == "FizzBuzz"` if `i` is divisible by `3` and `5`.
- `answer[i - 1] == "Fizz"` if `i` is divisible by `3`.
- `answer[i - 1] == "Buzz"` if `i` is divisible by `5`.
- `answer[i - 1] == to_string(i)` if none of the above conditions hold.

**Constraints:**
- $1 \le n \le 10^4$

## D. Intuition
Instead of writing four mutually exclusive `if / else if` branches (checking `i % 15 == 0` first), we can concatenate `"Fizz"` if `i % 3 == 0` and `"Buzz"` if `i % 5 == 0`. If the resulting string is empty, we use `to_string(i)`. This scales cleanly if more divisor-word rules are ever added.

## E. Optimal Approach
1. Pre-allocate `result` with `reserve(n)`.
2. Loop `i` from `1` to `n`:
   - Initialize `entry = ""`.
   - If `i % 3 == 0`, append `"Fizz"`.
   - If `i % 5 == 0`, append `"Buzz"`.
   - If `entry.empty()`, set `entry = to_string(i)`.
   - Append `entry` to `result`.
3. Return `result`.

## F. C++ Solution
Uses composable string concatenation for divisibility by `3` and `5` with `reserve(n)` to avoid vector reallocations.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O02_fizz_buzz/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — Each iteration from `1` to `n` performs $O(1)$ modulo checks and builds a short string of at most 8 characters.
- **Auxiliary Space Complexity:** $O(1)$ — Excluding the returned output vector, only a temporary string is used per iteration.
- **Total Space Complexity:** $O(n)$ for the output array of `n` strings.

## H. Dry Run
For `n = 5`:
- `i = 1`: `1 % 3 != 0`, `1 % 5 != 0` -> `"1"`
- `i = 2`: `"2"`
- `i = 3`: `3 % 3 == 0` -> `"Fizz"`
- `i = 4`: `"4"`
- `i = 5`: `5 % 5 == 0` -> `"Buzz"`
Result: `["1", "2", "Fizz", "4", "Buzz"]`.

## I. Edge Cases
- `n = 1`: Returns `["1"]`.
- Multiples of `15` (e.g., `i = 15`): Both `i % 3 == 0` and `i % 5 == 0` trigger, producing `"FizzBuzz"`.

## J. Correctness Explanation
By checking `i % 3 == 0` and `i % 5 == 0` sequentially and concatenating, multiples of `lcm(3, 5) = 15` receive `"Fizz"` followed by `"Buzz"` (`"FizzBuzz"`), multiples of only `3` receive `"Fizz"`, multiples of only `5` receive `"Buzz"`, and all other integers leave `entry` empty and receive `to_string(i)`.

## K. Additional Learning Information
- **Key Takeaway:** String-building / rule-composition avoids brittle `if (i % 15 == 0)` ordering and generalizes easily to additional rules (e.g., `"Jazz"` for `7`).
- **Pattern:** Modulo divisibility / Rule composition.
- **Common Mistakes:** Checking `i % 3 == 0` before `i % 15 == 0` when using `if / else if`, which prevents `"FizzBuzz"` from ever being produced.
- **Interview Tips:** Mention the extensibility advantage of concatenating rules over nested `if / else if` branches.
- **Related Concepts:** Modular arithmetic, Least Common Multiple (LCM).
