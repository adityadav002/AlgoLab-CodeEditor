# N06 · Single Number II

## A. Problem Information
- **Problem ID:** N06 (Num ID: 297)
- **Title:** Single Number II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/single-number-ii/
- **Topic(s):** Bit Manipulation, Array
- **Pattern:** P174 · XOR Properties / Single Number
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Pairs cancel; split into groups by a set bit for two uniques; per-bit counting mod 3 for triples.`
- **Hint / What You Learn:** `Per-bit counting mod 3`
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given an integer array `nums` where every element appears **three times** except for one element which appears **once**, find and return the single element.
- **Input:** `std::vector<int>& nums` ($1 \le \text{nums.size()} \le 3 \times 10^4$, $-2^{31} \le \text{nums}[i] \le 2^{31} - 1$).
- **Output:** `int` — the unique element.
- **Key Observations:**
  1. Plain XOR no longer cancels triples because $x \oplus x \oplus x = x$.
  2. However, each bit position $b \in \{0, \dots, 31\}$ is independent. Every number appearing 3 times contributes either `0` or `3` to the sum of bit $b$.

---

## D. Intuition
If we sum the $b$-th bit across all elements in `nums`, all numbers that appear 3 times contribute a multiple of `3` to that sum. Taking `bit_sum % 3` strips away all triples, leaving only the $b$-th bit of the unique element (`0` or `1`). Reconstructing all 32 bits recovers the unique integer.

---

## E. Optimal Approach
1. Initialize `uint32_t ans = 0`.
2. For each bit position `b` from `0` to `31`:
   - Sum `((uint32_t)x >> b) & 1U` across all `x` in `nums`.
   - If `bit_sum % 3 != 0`, set bit `b` in `ans`: `ans |= (1U << b)`.
3. Return `static_cast<int>(ans)`.

*Alternative:* A 2-variable bitwise state machine (`ones = (ones ^ x) & ~twos; twos = (twos ^ x) & ~ones;`) achieves a single pass with the same $O(n)$ time and $O(1)$ space, though per-bit counting generalizes immediately to "appears $k$ times".

---

## F. C++ Solution
Uses unsigned 32-bit shifts (`uint32_t`) to count each of the 32 bits modulo 3 safely for both positive and negative `int` values.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/N06_single_number_ii/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(32 \cdot n) = O(n)$.
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(n)$ for the input array, $O(1)$ extra space.

---

## H. Dry Run
Suppose `nums = [2, 2, 3, 2]` (`2 = 010_2`, `3 = 011_2`):
- `b = 0`: bits are `[0, 0, 1, 0]` -> `bit_sum = 1`, `1 % 3 = 1` -> set bit 0 of `ans`.
- `b = 1`: bits are `[1, 1, 1, 1]` -> `bit_sum = 4`, `4 % 3 = 1` -> set bit 1 of `ans`.
- `b = 2..31`: `bit_sum = 0` -> `0 % 3 = 0`.
`ans = 011_2 = 3`. Returns `3`.

---

## I. Edge Cases
- **Negative numbers (including `INT_MIN`):** Casting `x` to `uint32_t` before shifting avoids signed shift UB and handles the sign bit (bit 31) uniformly. Converting `uint32_t` back to `int` restores the exact two's complement value.
- **Single element (`nums = [42]`):** Every bit has `bit_sum` equal to `0` or `1`, so `ans` equals `42`.

---

## J. Correctness Explanation
Let the unique element be $u$, and let the other distinct elements be $a_1, \dots, a_m$, each appearing 3 times. For any bit $b \in \{0, \dots, 31\}$, let $\text{bit}_b(v) \in \{0, 1\}$ be bit $b$ of $v$. Then:
$$\text{bit\_sum}_b = \text{bit}_b(u) + 3 \sum_{j=1}^{m} \text{bit}_b(a_j) \equiv \text{bit}_b(u) \pmod{3}.$$
Since $\text{bit}_b(u) \in \{0, 1\}$, `bit_sum % 3` equals $\text{bit}_b(u)$ for every $b$, so `ans` reconstructs $u$ bit-for-bit.

---

## K. Additional Learning Information
- **Key Takeaway:** Per-bit counting modulo $k$ solves any "every element appears $k$ times except one" problem in $O(n)$ time and $O(1)$ space.
- **Pattern:** `P174 · XOR Properties / Single Number`.
- **Common Mistakes:**
  - Doing `1 << 31` on signed `int` (undefined behavior in C++). Always use `1U << b` with `uint32_t`.
- **Interview Tips:** Mention both the per-bit mod 3 method (easy to generalize to $k$) and the `ones`/`twos` finite-state-machine method (single pass).
- **Related Concepts:** Single Number (`N05`), Single Number III (`N07`).
