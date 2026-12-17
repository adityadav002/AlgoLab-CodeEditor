# N04 · Reverse Bits

## A. Problem Information
- **Problem ID:** N04 (Num ID: 295)
- **Title:** Reverse Bits
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/reverse-bits/
- **Topic(s):** Bit Manipulation
- **Pattern:** P171 · Set / Clear / Toggle Bits
- **Difficulty:** Easy

---

## B. Original Information from Excel
- **Approach:** `x|(1<<i), x&~(1<<i), x^(1<<i). Mind signed shifts and bit widths.`
- **Hint / What You Learn:** `Shift/mask loop`
- **Complexity:** `O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Reverse the bits of a given 32-bit unsigned integer `n`.
- **Input:** `uint32_t n` (a 32-bit unsigned integer).
- **Output:** `uint32_t` with the 32 bits of `n` in reversed order (bit `i` moves to bit `31 - i`).
- **Key Observations:**
  1. All 32 bits matter, including leading zeros (e.g., `1` becomes `2^31`).
  2. Using `uint32_t` guarantees logical (zero-fill) right shifts and avoids undefined behavior from left-shifting into a sign bit.

---

## D. Intuition
Think of `n` as a 32-bit stream where we pop the least significant bit one by one (`n & 1U`, `n >>= 1`) and push it onto the right end of `ans` (`ans = (ans << 1) | bit`). After 32 pushes, the first bit popped (original bit 0) has been shifted left 31 times to bit 31, and the last bit popped (original bit 31) sits at bit 0.

---

## E. Optimal Approach
1. Initialize `uint32_t ans = 0`.
2. Loop `i` from `0` to `31`:
   - `ans = (ans << 1) | (n & 1U);`
   - `n >>= 1;`
3. Return `ans`.

*Follow-up (Divide-and-Conquer Bit Swaps):* For repeated calls, we can swap 16-bit halves, then 8-bit bytes, 4-bit nibbles, 2-bit pairs, and 1-bit pairs in 5 masked shift steps without any loop.

---

## F. C++ Solution
Uses a clean 32-iteration shift-and-mask loop on `uint32_t`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/N04_reverse_bits/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(1)$ (fixed 32 iterations).
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(1)$.

---

## H. Dry Run
Suppose we trace a 4-bit example `n = 1011_2` (11):
- Start: `ans = 0000_2`
- `i = 0`: `n & 1 = 1` -> `ans = 0001_2`, `n = 0101_2`
- `i = 1`: `n & 1 = 1` -> `ans = 0011_2`, `n = 0010_2`
- `i = 2`: `n & 1 = 0` -> `ans = 0110_2`, `n = 0001_2`
- `i = 3`: `n & 1 = 1` -> `ans = 1101_2`, `n = 0000_2`
Result: `1101_2` (13), which is the reverse of `1011_2`.

---

## I. Edge Cases
- **`n = 0`:** All 32 bits are `0`; returns `0`.
- **`n = 0xFFFFFFFF`:** All 32 bits are `1`; returns `0xFFFFFFFF`.
- **`n = 1`:** Bit 0 moves to bit 31; returns `0x80000000` (`2147483648`).

---

## J. Correctness Explanation
In iteration $i$ ($0 \le i < 32$), `n & 1U` extracts original bit $i$ of the input. In the remaining $31 - i$ iterations, `ans` is shifted left $31 - i$ times, placing original bit $i$ at position $31 - i$ of `ans`. Since `ans` starts at `0`, every bit $i \in \{0, \dots, 31\}$ lands at $31 - i$.

---

## K. Additional Learning Information
- **Key Takeaway:** Always use unsigned types (`uint32_t`) when shifting across all 32 bits.
- **Pattern:** `P171 · Set / Clear / Toggle Bits`.
- **Common Mistakes:**
  - Stopping the loop early (`while (n > 0)`) instead of running all 32 iterations — this fails to pad the remaining shifts for leading zeros!
  - Left-shifting a signed `int` into bit 31 (undefined behavior in C++).
- **Interview Tips:** Mention the 5-step parallel bit-swap optimization if the interviewer asks the follow-up ("How would you optimize if this function is called many times?").
- **Related Concepts:** Number of 1 Bits (`N01`), Bitwise Masks.
