# C10 · Permutation in String

## A. Problem Information
- **ID:** C10
- **Title:** Permutation in String
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/permutation-in-string/
- **Topic(s):** Sliding Window, Hash Table, Two Pointers, String
- **Pattern:** P34 · Frequency-Based Window
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `Keep a count array for the window and compare/update counts as it slides.`
- **What You Learn (Hint / Learning):** `Count-array window`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given two strings `s1` and `s2`, return `true` if `s2` contains a permutation of `s1`, or `false` otherwise. In other words, return `true` if one of `s1`'s permutations is a **substring** of `s2`.

**Input:** `string s1`, `string s2` (`1 <= s1.length, s2.length <= 10^4`, both consist of lowercase English letters).
**Output:** `bool` (`true` if a permutation of `s1` exists as a contiguous substring of `s2`, else `false`).

**Key Observations:**
- Two strings are permutations of each other if and only if they have the **exact same length** and the **exact same character frequency distribution**.
- Thus, we only need to check all fixed-length substrings of `s2` of length `n1 = s1.size()`.

---

## D. Intuition
Instead of sorting each substring of length `n1` in `s2`, we maintain a 26-element frequency array for `s1` (`target`) and a 26-element frequency array for the current window of length `n1` in `s2` (`window`).
As the window slides right by 1 character, one character enters and one character leaves. By also tracking `matches` (how many of the 26 letters currently have `window[c] == target[c]`), each slide updates in $O(1)$ without even scanning the 26-element array.

---

## E. Optimal Approach
1. If `s1.size() > s2.size()`, return `false` immediately.
2. Build `target` and the initial `window` frequency arrays of size 26 using the first `n1` characters of `s1` and `s2`.
3. Count `matches`, the number of characters `c` in `0..25` where `target[c] == window[c]`. If `matches == 26`, return `true`.
4. Slide the window for `i` from `n1` to `n2 - 1`:
   - Let `inIdx = s2[i] - 'a'` and `outIdx = s2[i - n1] - 'a'`.
   - If `inIdx != outIdx`:
     - Update `matches` before and after incrementing `window[inIdx]`.
     - Update `matches` before and after decrementing `window[outIdx]`.
   - If `matches == 26`, return `true`.
5. Return `false`.

---

## F. C++ Solution
Uses two `std::array<int, 26>` frequency tables and an incremental `matches` counter for $O(1)$ per-step updates.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/C10_permutation_in_string/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n_1 + n_2)$, where $n_1 = |s_1|$ and $n_2 = |s_2|$. Building the initial counts takes $O(n_1)$, computing `matches` takes $O(26) = O(1)$, and sliding across `s2` takes $O(n_2 - n_1)$ with $O(1)$ work per step.
- **Auxiliary Space Complexity:** $O(1)$, since the two frequency arrays have fixed size `26`.
- **Total Space Complexity:** $O(n_1 + n_2)$ including the input strings.

---

## H. Dry Run
Input: `s1 = "ab"`, `s2 = "eidbaooo"` (`n1 = 2`, `n2 = 8`)
- `target`: `a:1, b:1`, others `0`.
- Initial window `"ei"`: `e:1, i:1`. `matches = 22` (`a, b, e, i` mismatch).
- `i = 2` (`'d'` in, `'e'` out): window `"id"`. `matches = 22`.
- `i = 3` (`'b'` in, `'i'` out): window `"db"`. `matches = 24` (`b` matches, `i` matches; `a, d` mismatch).
- `i = 4` (`'a'` in, `'d'` out): window `"ba"`. `matches = 26` (`a` matches, `d` matches). Returns `true`.

---

## I. Edge Cases
- **`s1.size() > s2.size()`:** Immediately returns `false`.
- **`s1.size() == 1`:** Checks if that single character appears anywhere in `s2`.
- **`inIdx == outIdx` during slide:** Window frequencies don't change; guarding `if (inIdx != outIdx)` avoids double-counting `matches` changes.
- **Identical strings (`s1 == s2`):** Initial `matches == 26`, returns `true` before the slide loop.

---

## J. Correctness Explanation
**Invariant:** At every step, `window` holds the exact character frequencies of `s2[i - n1 + 1 .. i]`, and `matches` equals $|\{c \in [0, 25] : \text{window}[c] = \text{target}[c]\}|$.
- Whenever `inIdx != outIdx`, `window[inIdx]` and `window[outIdx]` are independent entries. If an entry matched before modification, it ceases to match (`--matches`); if it matches after modification, it adds a match (`++matches`).
- Since `matches == 26` if and only if all 26 character counts are identical, returning `true` on `matches == 26` is both necessary and sufficient.

---

## K. Additional Learning Information
- **Key Takeaway:** Fixed-size frequency matching can be updated in $O(1)$ per slide using a `matches` counter.
- **Pattern:** P34 · Frequency-Based Window.
- **Common Mistakes:**
  - Not guarding `if (inIdx != outIdx)` when updating `matches` (actually works if done sequentially per index, but skipping when `inIdx == outIdx` is cleaner and faster).
  - Failing to handle `s1.size() > s2.size()`.
- **Interview Tips:** Comparing two 26-element arrays directly is $O(26 \cdot n_2)$, which is already $O(n_2)$, so mention both approaches and explain why `matches` avoids the factor of 26 in the loop.
- **Related Concepts:** Find All Anagrams in a String (LC 438), Minimum Window Substring (LC 76).
