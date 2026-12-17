# N09 · Bitwise AND of Numbers Range

## A. Problem Information
- **Problem ID:** N09 (Num ID: 300)
- **Title:** Bitwise AND of Numbers Range
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/bitwise-and-of-numbers-range/
- **Topic(s):** Bit Manipulation
- **Pattern:** P170 · AND / OR / XOR Basics
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Know the identities x&(x-1), x&-x, x^x=0; always parenthesise bit operations.`
- **Hint / What You Learn:** `Common prefix`
- **Complexity:** `O(1)-O(log n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given two integers `left` and `right` representing the inclusive range `[left, right]`, return the bitwise AND of all numbers in this range.
- **Input:** `int left, int right` ($0 \le \text{left} \le \text{right} \le 2^{31} - 1$).
- **Output:** `int` — `left & (left + 1) & ... & right`.
- **Key Observations:**
  1. The range size can be up to $2^{31} - 1$, so iterating through every number in `[left, right]` would TLE.
  2. In any contiguous range `[left, right]`, whenever a bit flips from `0` to `1` (or `1` to `0`) anywhere in the range, its bitwise AND across the range becomes `0`.

---

## D. Intuition
Consider the binary representations of `left` and `right`. Since we count continuously from `left` to `right`, every bit to the right of the **longest common binary prefix** of `left` and `right` must take both values `0` and `1` at some point in `[left, right]`. Therefore, the bitwise AND of the entire range is simply the **common binary prefix** of `left` and `right` padded with zeros!

---

## E. Optimal Approach
1. While `left < right`:
   - Clear the lowest set bit of `right`: `right &= (right - 1);`
2. Return `right`.

*Why this finds the common prefix:* Clearing the lowest set bit of `right` jumps `right` down to a smaller number whose bits in `[left, right]` are already ANDed in (`right & (right - 1)`). As soon as `right <= left`, all differing suffix bits have been cleared and `right` equals the common prefix.

*Alternative:* Shift both `left` and `right` right (`left >>= 1; right >>= 1; ++shift;`) until `left == right`, then return `left << shift`. Both approaches run in $O(\log(\text{right})) \le 32$ steps.

---

## F. C++ Solution
Uses Brian Kernighan's `right &= (right - 1)` loop until `right <= left` to strip the differing suffix bits in at most 31 steps.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/N09_bitwise_and_of_numbers_range/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(\log n)$ (at most 31 iterations for 31-bit non-negative integers, so $O(1)$ for fixed-width `int`).
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(1)$.

---

## H. Dry Run
Suppose `left = 5` (`0101_2`), `right = 7` (`0111_2`):
1. `left < right` (`5 < 7`): `right = 7 & 6 = 0110_2` (6).
2. `left < right` (`5 < 6`): `right = 6 & 5 = 0100_2` (4).
3. Now `left < right` (`5 < 4`) is `false`.
Returns `4` (`0100_2`). Indeed, `5 & 6 & 7 = 4`.

---

## I. Edge Cases
- **`left == right`:** Loop does not execute; returns `right` (= `left`).
- **`left = 0`:** `right` keeps dropping its lowest set bit until `right == 0`; returns `0`.
- **`right = INT_MAX` (`2147483647`):** Since `left < right` implies `right >= 1`, `right - 1` never underflows, and `right` never overflows.

---

## J. Correctness Explanation
Let $P$ be the longest common binary prefix of `left` and `right` (with trailing zeros), and suppose they first differ at bit $k$ (so `left` has `0` at bit $k$ and `right` has `1` at bit $k$). Every number in `[left, right]` shares the prefix $P$, so all bits above $k$ are preserved in the range AND. Meanwhile, the number with prefix $P$, bit $k = 1$, and all lower bits `0` lies in `[left, right]`, and its predecessor (bit $k = 0$, all lower bits `1`) also lies in `[left, right]`; their AND zeroes out bit $k$ and all bits below $k$. Thus the true answer is $P$. In our loop, each `right &= (right - 1)` clears the lowest set bit of `right`—which never affects bits in $P$ while `right > P`, and stops as soon as `right <= left`, which occurs at `right == P`.

---

## K. Additional Learning Information
- **Key Takeaway:** The bitwise AND of a contiguous range `[left, right]` is its longest common binary prefix.
- **Pattern:** `P170 · AND / OR / XOR Basics` (and `P173 · Brian Kernighan's Algorithm`).
- **Common Mistakes:**
  - Iterating from `left` to `right` (TLE when `right - left` is large).
  - Using `left + 1` in a naive loop when `left == INT_MAX` (overflow).
- **Interview Tips:** Explain both the "common prefix via right-shift" and "Kernighan's `right &= (right - 1)`" approaches, as they illustrate the same insight from two angles.
- **Related Concepts:** Brian Kernighan's Algorithm (`N01`), Longest Common Prefix.
