# H11 · Letter Combinations of a Phone Number

## A. Problem Information
- **ID:** H11 (Numeric ID: 156)
- **Title:** Letter Combinations of a Phone Number
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/letter-combinations-of-a-phone-number/
- **Topic(s):** Recursion, Backtracking, String
- **Pattern:** P84 · Choose-Explore-Unchoose
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Template: append, recurse, pop. Prune invalid partial states early.
- **What You Learn (Hint / Learning):** Index-driven recursion
- **Complexity:** exponential
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given a string `digits` containing digits from `'2'` to `'9'` inclusive, return all possible letter combinations that the number could represent based on a standard telephone keypad mapping (`2 -> "abc"`, `3 -> "def"`, `4 -> "ghi"`, `5 -> "jkl"`, `6 -> "mno"`, `7 -> "pqrs"`, `8 -> "tuv"`, `9 -> "wxyz"`). Return the answer in any order.

- **Input:** `string digits` (`0 <= digits.length <= 4`, each char in `['2', '9']`).
- **Output:** `vector<string>` of all letter combinations. If `digits` is empty, return `{}`.
- **Key Observations:**
  - Each digit maps to 3 or 4 letters.
  - The $i$-th character of every output string must come from the letters mapped to `digits[i]`.
  - There are no duplicates or reuse constraints across different positions—it is a Cartesian product of the letter sets at each index.

---

## D. Intuition
Use index-driven backtracking: at recursion depth `index`, look up the letters corresponding to `digits[index]`, append each letter to `current`, recurse on `index + 1`, and pop the letter afterward. When `index == digits.size()`, `current` has one letter per digit and is added to `result`.

---

## E. Optimal Approach
1. Handle the empty input edge case: if `digits.empty()`, return `{}`.
2. Store the keypad mapping in a `constexpr` array `KEYPAD` of size 10.
3. Define `backtrack(index, digits, current, result)`:
   - If `index == digits.size()`, push `current` to `result` and return.
   - Iterate over each character `ch` in `KEYPAD[digits[index] - '0']`:
     - `current.push_back(ch)`
     - `backtrack(index + 1, digits, current, result)`
     - `current.pop_back()`
4. Return `result`.

---

## F. C++ Solution
Implements index-driven choose-explore-unchoose backtracking with a fixed `constexpr` keypad lookup table.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H11_letter_combinations_of_a_phone_number/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(4^N \cdot N)$, where $N = \text{digits.size()}$. Each digit maps to at most 4 letters, producing at most $4^N$ combinations, and each combination takes $O(N)$ time to copy into `result`.
- **Auxiliary Space:** $O(N)$ for the recursion call stack and `current` string (excluding the output).
- **Total Space:** $O(4^N \cdot N)$ to store all generated combinations.

---

## H. Dry Run
Input: `digits = "23"` (`'2' -> "abc"`, `'3' -> "def"`)

1. `backtrack(0, current="")`:
   - `'a'`: `current="a"`, `backtrack(1, "a")`:
     - `'d'`: `current="ad"` -> `index == 2`, record `"ad"`, pop `'d'`.
     - `'e'`: `current="ae"` -> record `"ae"`, pop `'e'`.
     - `'f'`: `current="af"` -> record `"af"`, pop `'f'`.
     - Pop `'a'`.
   - `'b'`: `current="b"` -> records `"bd"`, `"be"`, `"bf"`. Pop `'b'`.
   - `'c'`: `current="c"` -> records `"cd"`, `"ce"`, `"cf"`. Pop `'c'`.

Output: `["ad","ae","af","bd","be","bf","cd","ce","cf"]`.

---

## I. Edge Cases
- `digits = ""`: Must return `{}` (not `{""}`!). Explicitly handled before calling `backtrack`.
- `digits = "7"` or `"9"`: Digits with 4 letters instead of 3.
- `digits.length() == 4` (max constraint): At most $4^4 = 256$ strings, runs instantaneously.

---

## J. Correctness Explanation
- **Bijection with Cartesian Product:** At depth `index`, `backtrack` branches over every letter of `KEYPAD[digits[index] - '0']` independently of previous choices. By induction on `index`, the leaves at depth $N$ correspond one-to-one with all elements of $L_0 \times L_1 \times \dots \times L_{N-1}$.

---

## K. Additional Learning Information
- **Key Takeaway:** Index-driven recursion (`index + 1`) cleanly computes the Cartesian product of variable-sized sets without extra visited tracking.
- **Pattern:** P84 · Choose-Explore-Unchoose.
- **Common Mistakes:**
  - Returning `{""}` instead of `{}` when `digits` is empty.
  - Passing `current` by value instead of by reference (`push_back` / `pop_back`), which causes unnecessary string copies at every node.
- **Interview Tips:** Mention that iterative BFS/queue expansion is an alternative, but DFS backtracking uses $O(N)$ auxiliary space instead of $O(4^N)$ intermediate queue space.
- **Related Concepts:** Generate Parentheses (LeetCode 22), Binary Watch (LeetCode 401).
