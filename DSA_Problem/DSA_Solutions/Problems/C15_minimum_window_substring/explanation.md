# C15 · Minimum Window Substring

## A. Problem Information
- **ID:** C15
- **Title:** Minimum Window Substring
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/minimum-window-substring/
- **Topic(s):** Sliding Window, Hash Table, String
- **Pattern:** P32 · Minimum Window
- **Difficulty:** Hard (Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** `Shrink while the window is VALID and record the best. Track need/formed counters instead of re-checking everything.`
- **What You Learn (Hint / Learning):** `need/formed counters`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given two strings `s` and `t` of lengths `m` and `n` respectively, return the **minimum window substring** of `s` such that every character in `t` (including duplicates) is included in the window. If there is no such substring, return the empty string `""`.

**Input:** `string s`, `string t` (`1 <= m, n <= 10^5`, `s` and `t` consist of uppercase and lowercase English letters).
**Output:** `string` — the shortest substring of `s` covering all characters of `t` with multiplicity, or `""` if none exists.

**Key Observations:**
- Unlike "longest valid window" (where we shrink while *invalid*), here we want the **shortest** valid window, so we expand `right` until valid and then shrink `left` **while valid**, updating the minimum length at each valid state.
- Checking validity by scanning all character counts takes $O(|\Sigma|)$ per step; instead, tracking `required` (distinct chars in `t`) and `formed` (how many distinct chars currently meet `window[c] >= need[c]`) gives $O(1)$ validity checks.

---

## D. Intuition
Use two pointers `left` and `right`. Expand `right` to include characters into `window` until all required characters and their multiplicities from `t` are satisfied (`formed == required`). Once valid, greedily advance `left` to discard unnecessary characters from the front while preserving validity, recording the smallest window seen.

---

## E. Optimal Approach
1. If `t.size() > s.size()`, return `""`.
2. Build `need[128]` from `t`, and count `required` (number of distinct characters in `t`).
3. Maintain `window[128]`, `formed = 0`, `left = 0`, `minLen = INT_MAX`, `minStart = 0`.
4. Iterate `right` from `0` to `s.size() - 1`:
   - Increment `window[s[right]]`.
   - If `need[s[right]] > 0 && window[s[right]] == need[s[right]]`, increment `formed`.
   - While `formed == required`:
     - If `right - left + 1 < minLen`, update `minLen` and `minStart = left`.
     - Decrement `window[s[left]]`.
     - If `need[s[left]] > 0 && window[s[left]] < need[s[left]]`, decrement `formed`.
     - Increment `left`.
5. Return `""` if `minLen == INT_MAX`, else `s.substr(minStart, minLen)`.

---

## F. C++ Solution
Uses fixed-size `std::array<int, 128>` ASCII frequency tables and `required`/`formed` counters for $O(1)$ per-step updates.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/C15_minimum_window_substring/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(|s| + |t|)$. Building `need` takes $O(|t|)$, and both `left` and `right` traverse `s` at most once with $O(1)$ work per character.
- **Auxiliary Space Complexity:** $O(1)$, since `need` and `window` are fixed-size arrays of length `128`.
- **Total Space Complexity:** $O(|s| + |t|)$ including the input strings and output substring.

---

## H. Dry Run
Input: `s = "ADOBECODEBANC"`, `t = "ABC"`
- `need`: `A:1, B:1, C:1`, `required = 3`.
- Expand `right` to `5` (`"ADOBEC"`): `formed` reaches `3`.
  - Record `"ADOBEC"` (len 6).
  - Pop `'A'` at `left=0` -> `formed=2`, `left=1`.
- Expand `right` to `10` (`"DOBECODEBA"`): `'A'` restores `formed=3`.
  - Shrink `left` past `D, O, B, E, C`? At `left=5` (`'C'`), removing `'C'` drops `formed` to `2`! Before removing `'C'`, window `"CODEBA"` has len 6; `left` stops at `6` (`"ODEBA"`).
- Expand `right` to `12` (`'C'`): `formed=3`.
  - Shrink `left` from `6` to `9` (`"BANC"`, len 4), record `minLen = 4, minStart = 9`.
  - Pop `'B'` at `left=9` -> `formed=2`, `left=10`.
- Output: `"BANC"`.

---

## I. Edge Cases
- **`t.size() > s.size()`:** Immediately returns `""`.
- **No valid window exists:** `minLen` stays `INT_MAX`, returns `""`.
- **Duplicates in `t` (e.g. `t = "AA"`):** `formed` only increments when `window['A'] == need['A']` (i.e., reaches 2), and decrements only when `window['A'] < need['A']` (drops below 2).
- **Mixed uppercase and lowercase:** `128`-sized ASCII array handles all ASCII characters seamlessly.

---

## J. Correctness Explanation
**Invariant:** Whenever the inner `while` loop terminates, `s[left..right]` is invalid (missing at least one character of `t`), and `left - 1` (if `left > 0` and we just exited the `while` loop) was the largest start index for which `s[start..right]` was valid.
- Therefore, for every `right`, the shortest valid window ending at `right` is tested inside the `while` loop before `formed` drops below `required`.
- Taking the minimum over all `right` guarantees finding the global minimum window substring.

---

## K. Additional Learning Information
- **Key Takeaway:** For **minimum** valid window problems, shrink `left` **while valid** (unlike maximum valid window, where you shrink while invalid).
- **Pattern:** P32 · Minimum Window.
- **Common Mistakes:**
  - Incrementing `formed` whenever `window[c] >= need[c]` instead of `==`, which overcounts duplicates.
  - Using `substr` inside the loop instead of storing `(minStart, minLen)` and calling `substr` once at the end.
- **Interview Tips:** Emphasize the `required`/`formed` optimization and why storing `(minStart, minLen)` avoids $O(n^2)$ string copying.
- **Related Concepts:** Permutation in String (LC 567), Smallest Subsequence / Minimum Window Subsequence (LC 727).
