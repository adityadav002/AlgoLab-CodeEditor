# N07 · Single Number III

## A. Problem Information
- **Problem ID:** N07 (Num ID: 298)
- **Title:** Single Number III
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/single-number-iii/
- **Topic(s):** Bit Manipulation, Array
- **Pattern:** P174 · XOR Properties / Single Number
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Pairs cancel; split into groups by a set bit for two uniques; per-bit counting mod 3 for triples.`
- **Hint / What You Learn:** `Split by a set bit`
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given an integer array `nums` in which **two** elements appear only once and all other elements appear **twice**, find and return the two unique elements (in any order).
- **Input:** `std::vector<int>& nums` ($2 \le \text{nums.size()} \le 3 \times 10^4$, $-2^{31} \le \text{nums}[i] \le 2^{31} - 1$).
- **Output:** `std::vector<int>` of length 2 containing the two unique elements.
- **Key Observations:**
  1. XORing all elements gives `xor_all = a ^ b`, where `a` and `b` are the two unique numbers.
  2. Since `a != b`, `xor_all != 0`, meaning at least one bit is set in `xor_all`.

---

## D. Intuition
Any bit `k` that is `1` in `a ^ b` must be `1` in one of `{a, b}` and `0` in the other. If we partition `nums` into two groups—those with bit `k` set and those with bit `k` unset—then `a` and `b` are guaranteed to land in **different** groups, while every paired number lands in the **same** group as its twin. XORing each group independently reveals `a` and `b`!

---

## E. Optimal Approach
1. XOR all elements of `nums` into `uint32_t xor_all`.
2. Isolate the lowest set bit of `xor_all`: `diff_bit = xor_all & (~xor_all + 1U)` (equivalent to `xor_all & -xor_all` in unsigned arithmetic).
3. Initialize `a = 0, b = 0`.
4. For each `x` in `nums`:
   - If `(uint32_t)x & diff_bit` is non-zero, `a ^= x`.
   - Else, `b ^= x`.
5. Return `{a, b}`.

---

## F. C++ Solution
Two-pass XOR partition using `uint32_t` to safely isolate the lowest set bit even when `xor_all` equals `INT_MIN`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/N07_single_number_iii/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — two linear passes over `nums`.
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(n)$ for the input array, $O(1)$ extra space.

---

## H. Dry Run
Suppose `nums = [1, 2, 1, 3, 2, 5]`:
- Pass 1: `xor_all = 3 ^ 5 = 011_2 ^ 101_2 = 110_2` (6).
- Lowest set bit: `diff_bit = 6 & (~6 + 1) = 010_2` (2).
- Pass 2:
  - Bit 1 set (`& 2 != 0`): `2, 3, 2` -> `a = 2 ^ 3 ^ 2 = 3`.
  - Bit 1 unset (`& 2 == 0`): `1, 1, 5` -> `b = 1 ^ 1 ^ 5 = 5`.
Returns `[3, 5]`.

---

## I. Edge Cases
- **`xor_all == INT_MIN` (`-2147483648`):** In signed 32-bit `int`, `-INT_MIN` is undefined behavior (signed overflow). Performing the negation in `uint32_t` (`~xor_all + 1U`) completely avoids overflow.
- **Array of size 2 (`nums = [0, -1]`):** `xor_all = -1`, `diff_bit = 1`, splits `0` and `-1` cleanly.

---

## J. Correctness Explanation
Since `a != b`, `xor_all = a ^ b != 0`, so `diff_bit` is a power of two $2^k$ where `a` and `b` differ at bit $k$. Every other value $v$ appears twice, and both copies have the same bit $k$, so both copies are routed to the same accumulator (`a` or `b`) and cancel via $v \oplus v = 0$. Hence, one accumulator ends with `a` and the other with `b`.

---

## K. Additional Learning Information
- **Key Takeaway:** When XOR leaves `a ^ b`, use a differing bit (`x & -x`) to reduce the problem to two independent Single Number (`N05`) subproblems.
- **Pattern:** `P174 · XOR Properties / Single Number`.
- **Common Mistakes:**
  - Computing `xor_all & -xor_all` on a signed `int` when `xor_all == INT_MIN`.
- **Interview Tips:** Highlight why `uint32_t` is used for `xor_all & (~xor_all + 1U)`—interviewers love catching signed overflow edge cases.
- **Related Concepts:** Single Number (`N05`), Single Number II (`N06`), Missing Two Numbers.
