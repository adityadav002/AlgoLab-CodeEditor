# B02 — Valid Palindrome

## A. Problem Information
- **ID:** B02
- **Title:** Valid Palindrome
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/valid-palindrome/
- **Topic(s):** Two Pointers
- **Pattern:** P20 · Opposite-Direction Two Pointers
- **Difficulty:** Easy (`Foundation`)

---

## B. Original Information from Excel
- **Approach:** Pointers at both ends of sorted/symmetric data; move the one that can only improve the answer, and be able to justify why.
- **What You Learn:** Skip non-alphanumerics
- **Complexity:** O(n), O(1)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given a string `s`, return `true` if it is a palindrome after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, or `false` otherwise.

- **Input:** `string s` (`1 <= s.length <= 2 * 10^5`, printable ASCII characters).
- **Output:** `bool`.
- **Key Observations:**
  1. Instead of allocating a new filtered string ($O(n)$ space), we can skip non-alphanumeric characters on the fly using two pointers.
  2. In C++, `std::isalnum` and `std::tolower` expect `unsigned char` (or `EOF`) — casting `static_cast<unsigned char>(c)` avoids undefined behavior on negative `char` values.

---

## D. Intuition
Place `left = 0` and `right = s.size() - 1`. Advance `left` past any non-alphanumeric characters, and retreat `right` past any non-alphanumeric characters. Then compare the lowercased characters at `left` and `right`. If they differ, return `false`; otherwise, move both inward.

---

## E. Optimal Approach
1. Initialize `left = 0`, `right = s.size() - 1`.
2. While `left < right`:
   - While `left < right` and `!isalnum(s[left])`, `++left`.
   - While `left < right` and `!isalnum(s[right])`, `--right`.
   - If `tolower(s[left]) != tolower(s[right])`, return `false`.
   - `++left`, `--right`.
3. Return `true`.

---

## F. C++ Solution
Uses opposite-direction two pointers with `<cctype>` (`isalnum`, `tolower`) and `unsigned char` casts to check palindrome symmetry in $O(1)$ auxiliary space.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/B02_valid_palindrome/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — each character is visited at most once by `left` or `right`.
- **Auxiliary Space:** $O(1)$ — no filtered string is allocated.
- **Total Space:** $O(n)$ — input string only.

---

## H. Dry Run
Input: `s = "A man, a plan, a canal: Panama"`
- `left = 0 ('A')`, `right = 29 ('a')` → `'a' == 'a'` → `left = 1, right = 28`
- `left` skips `' '` to `2 ('m')`, `right = 28 ('m')` → `'m' == 'm'`
- Continues skipping spaces, commas, and colons symmetrically until `left >= right`.
- Returns `true`.

---

## I. Edge Cases
- **Only non-alphanumeric characters (`"., !?"`):** `left` and `right` meet without mismatch → returns `true` (empty filtered string is a palindrome).
- **Digits mixed with letters (`"0P"`):** `'0' != 'p'` → returns `false` (digits are alphanumeric!).
- **Single character (`"a"`):** Loop doesn't run → returns `true`.

---

## J. Correctness Explanation
**Invariant:** All alphanumeric characters strictly before `left` and strictly after `right` have already been matched in pairs (case-insensitively). If a mismatch is ever found, the filtered string cannot be a palindrome. When `left >= right`, at most one alphanumeric character remains in the center, so the filtered string is a palindrome.

---

## K. Additional Learning Information
- **Key Takeaway:** Skipping unwanted characters inside an opposite-direction two-pointer loop avoids $O(n)$ string-building space.
- **Pattern:** Opposite-Direction Two Pointers (`P20`).
- **Common Mistakes:**
  - Forgetting that digits (`0-9`) are alphanumeric (`isalnum`, not `isalpha`).
  - Forgetting `left < right` inside the inner `while` loops, causing out-of-bounds access when all characters are non-alphanumeric.
- **Interview Tips:** Mention `static_cast<unsigned char>` for `<cctype>` functions as good C++ hygiene.
- **Related Concepts:** Reverse String (B01), Valid Palindrome II.
