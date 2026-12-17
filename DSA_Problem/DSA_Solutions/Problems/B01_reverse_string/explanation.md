# B01 — Reverse String

## A. Problem Information
- **ID:** B01
- **Title:** Reverse String
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/reverse-string/
- **Topic(s):** Two Pointers
- **Pattern:** P20 · Opposite-Direction Two Pointers
- **Difficulty:** Easy (`Foundation`)

---

## B. Original Information from Excel
- **Approach:** Pointers at both ends of sorted/symmetric data; move the one that can only improve the answer, and be able to justify why.
- **What You Learn:** Swap from both ends
- **Complexity:** O(n), O(1)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Write a function that reverses a string given as an array of characters `s`, modifying the input array **in-place** with $O(1)$ extra memory.

- **Input:** `vector<char>& s` (`1 <= s.length <= 10^5`).
- **Output:** `void` (modifies `s` in-place).
- **Key Observations:**
  1. Reversing an array of length `n` maps index `i` to `n - 1 - i`.
  2. Swapping `s[left]` and `s[right]` while moving `left` forward and `right` backward places both elements into their final reversed positions simultaneously.

---

## D. Intuition
Two pointers start at the outermost characters (`left = 0`, `right = n - 1`). Swapping them puts both into their reversed spots. Moving inward (`left++`, `right--`) repeats this for the remaining inner substring until the pointers meet or cross.

---

## E. Optimal Approach
1. Initialize `left = 0` and `right = s.size() - 1`.
2. While `left < right`:
   - `swap(s[left], s[right])`
   - Increment `left`, decrement `right`.

---

## F. C++ Solution
Uses opposite-direction two pointers to swap symmetric characters in-place.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/B01_reverse_string/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — performs $\lfloor n / 2 \rfloor$ swaps.
- **Auxiliary Space:** $O(1)$ — only `left`, `right`, and a temporary swap variable.
- **Total Space:** $O(n)$ — input array only.

---

## H. Dry Run
Input: `s = ['h', 'e', 'l', 'l', 'o']`
- Start: `left = 0`, `right = 4` → swap `'h'` and `'o'` → `['o', 'e', 'l', 'l', 'h']`
- `left = 1`, `right = 3` → swap `'e'` and `'l'` → `['o', 'l', 'l', 'e', 'h']`
- `left = 2`, `right = 2` → `left < right` is false → loop ends.
Result: `['o', 'l', 'l', 'e', 'h']`.

---

## I. Edge Cases
- **Single character (`['a']`):** `left = 0, right = 0`, loop doesn't run, remains `['a']`.
- **Even length (`['a', 'b']`):** Swaps `'a'` and `'b'`, then `left = 1, right = 0`, loop ends.
- **Empty vector:** `right = -1`, `left < right` is false, safely does nothing.

---

## J. Correctness Explanation
**Invariant:** After `k` iterations, the prefix `s[0..k-1]` and suffix `s[n-k..n-1]` contain the exact reversed counterparts of the original suffix and prefix, while `s[k..n-1-k]` is untouched. When `left >= right`, at most 1 middle element remains (which is its own reverse), so the entire array is reversed.

---

## K. Additional Learning Information
- **Key Takeaway:** Opposite-direction two pointers are the canonical way to reverse or check symmetry in $O(1)$ space.
- **Pattern:** Opposite-Direction Two Pointers (`P20`).
- **Common Mistakes:** Using recursion (which uses $O(n)$ call stack space instead of $O(1)$).
- **Interview Tips:** Avoid `std::reverse` if the interviewer wants to see the manual two-pointer loop.
- **Related Concepts:** Valid Palindrome (B02), Reverse Words in a String.
