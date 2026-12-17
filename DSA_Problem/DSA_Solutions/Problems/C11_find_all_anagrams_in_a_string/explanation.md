# C11 · Find All Anagrams in a String

## A. Problem Information
- **ID:** C11
- **Title:** Find All Anagrams in a String
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/find-all-anagrams-in-a-string/
- **Topic(s):** Sliding Window, Hash Table, String
- **Pattern:** P34 · Frequency-Based Window
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `Keep a count array for the window and compare/update counts as it slides.`
- **What You Learn (Hint / Learning):** `Fixed-length freq compare`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given two strings `s` and `p`, return an array of all the **start indices** of `p`'s anagrams in `s`. You may return the answer in any order.

**Input:** `string s`, `string p` (`1 <= s.length, p.length <= 3 * 10^4`, both consist of lowercase English letters).
**Output:** `vector<int>` containing every starting index `idx` such that `s.substr(idx, p.size())` is an anagram of `p`.

**Key Observations:**
- An anagram of `p` has the exact same length `np = p.size()` and the exact same character frequencies as `p`.
- Every candidate substring in `s` has fixed length `np`, so we slide a window of size `np` across `s` from left to right.

---

## D. Intuition
This is the "find all occurrences" counterpart to Permutation in String (C10). Instead of returning `true` on the first match, we record every starting index `i - np + 1` where the window's frequency array matches `p`'s frequency array.

---

## E. Optimal Approach
1. Let `ns = s.size()` and `np = p.size()`. If `np > ns`, return `{}`.
2. Initialize two `array<int, 26>` frequency arrays: `target` for `p` and `window` for `s[0..np-1]`.
3. If `target == window`, push `0` to `result`.
4. For `i` from `np` to `ns - 1`:
   - Increment `window[s[i] - 'a']` (entering character).
   - Decrement `window[s[i - np] - 'a']` (leaving character).
   - If `target == window`, push `i - np + 1` to `result`.
5. Return `result`.

**Alternatives & Trade-offs:**
- Comparing `target == window` (`std::array<int, 26>`) takes 26 integer comparisons per step ($O(26 \cdot n_s) = O(n_s)$), which is extremely cache-friendly and concise. Alternatively, tracking a `matches` counter avoids the 26-element comparison at the cost of a few extra branches per character.

---

## F. C++ Solution
Maintains two fixed-size `std::array<int, 26>` frequency tables and compares them as the window of size `p.size()` slides across `s`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/C11_find_all_anagrams_in_a_string/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n_s + n_p)$, where $n_s = |s|$ and $n_p = |p|$ (with a constant factor of 26 for comparing the fixed-size arrays).
- **Auxiliary Space Complexity:** $O(1)$ excluding the output vector `result` (two arrays of size 26).
- **Total Space Complexity:** $O(n_s + n_p)$ including the input strings and output vector (at most $n_s$ indices).

---

## H. Dry Run
Input: `s = "cbaebabacd"`, `p = "abc"` (`ns = 10`, `np = 3`)
- `target`: `a:1, b:1, c:1`.
- Initial window `"cba"` (index 0): `a:1, b:1, c:1` == `target` -> `result = [0]`.
- `i = 3` (`'e'` in, `'c'` out): window `"bae"`, mismatch.
- `i = 4` (`'a'` in, `'b'` out): window `"aea"`, mismatch.
- `i = 5` (`'b'` in, `'a'` out): window `"eab"`, mismatch.
- `i = 6` (`'a'` in, `'e'` out): window `"aba"`, mismatch.
- `i = 7` (`'b'` in, `'a'` out): window `"bab"`, mismatch.
- `i = 8` (`'a'` in, `'b'` out): window `"aba"`, mismatch.
- `i = 9` (`'c'` in, `'a'` out): window `"bac"`, `a:1, b:1, c:1` == `target` -> `result = [0, 6]`.

Output: `[0, 6]`.

---

## I. Edge Cases
- **`p.size() > s.size()`:** Returns empty vector `{}`.
- **Overlapping anagrams (`s = "abab", p = "ab"`):** Returns `[0, 1, 2]`.
- **Single character (`s = "a", p = "a"`):** Returns `[0]`.
- **No anagrams found:** Returns `{}`.

---

## J. Correctness Explanation
**Invariant:** Before each comparison, `window` stores the exact character frequencies of the substring `s[start .. start + np - 1]` (where `start = 0` initially, and `start = i - np + 1` in the loop).
- Two strings of equal length `np` are anagrams of each other if and only if their character frequency arrays are equal.
- Since every starting index from `0` to `ns - np` is checked exactly once, `result` contains all and only the starting indices of anagrams of `p` in `s`.

---

## K. Additional Learning Information
- **Key Takeaway:** Fixed-size `std::array<int, 26>` supports direct `==` comparison in C++ and is ideal for lowercase-alphabet anagram problems.
- **Pattern:** P34 · Frequency-Based Window.
- **Common Mistakes:**
  - Pushing `i` instead of `i - np + 1` as the starting index.
  - Forgetting to check index `0` before starting the slide loop.
- **Interview Tips:** Point out that `26` is a constant independent of `n`, so comparing `array<int, 26>` is $O(1)$ asymptotically, and mention the `matches` optimization if the alphabet size $\Sigma$ were large (e.g., Unicode).
- **Related Concepts:** Permutation in String (LC 567), Group Anagrams (LC 49).
