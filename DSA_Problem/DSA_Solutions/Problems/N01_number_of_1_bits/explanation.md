# N01 · Number of 1 Bits

## A. Problem Information
- **Problem ID:** N01 (Num ID: 292)
- **Title:** Number of 1 Bits
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/number-of-1-bits/
- **Topic(s):** Bit Manipulation
- **Pattern:** P173 · Brian Kernighan's Algorithm
- **Difficulty:** Foundation (`Easy`)

---

## B. Original Information from Excel
- **Approach:** `x &= x-1 removes the lowest set bit; loop count = number of set bits.`
- **Hint / What You Learn:** `Kernighan's trick`
- **Complexity:** `O(set bits)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given a positive/unsigned 32-bit integer `n`, return the number of set bits (`1`s) in its binary representation (also known as the Hamming weight).
- **Input:** `uint32_t n` (an unsigned 32-bit integer, $0 \le n \le 2^{32} - 1$; on newer LeetCode constraints $1 \le n \le 2^{31} - 1$).
- **Output:** `int` — the count of `1` bits in `n`.
- **Key Observations:**
  1. Checking every bit from `0` to `31` always takes 32 iterations, even when `n` has only 1 or 2 set bits.
  2. Subtracting `1` from `n` flips the rightmost `1` bit to `0` and all trailing `0` bits to `1`.

---

## D. Intuition
If we can jump directly from one set bit to the next without inspecting the `0` bits in between, the loop will run only as many times as there are `1` bits. Doing `n & (n - 1)` erases the lowest set bit of `n` in a single operation.

---

## E. Optimal Approach
1. Initialize `count = 0`.
2. While `n != 0`:
   - Clear the lowest set bit: `n &= (n - 1)`.
   - Increment `count`.
3. Return `count`.

*Alternative:* Iterating 32 times with `(n >> i) & 1` also takes $O(1)$ time (32 iterations), and C++20 provides `std::popcount(n)` (or GCC's `__builtin_popcount(n)`). Brian Kernighan's algorithm is the standard interview technique because it runs in $O(\text{popcount}(n))$ without relying on compiler intrinsics.

---

## F. C++ Solution
Implements Brian Kernighan's bit-clearing loop on `uint32_t n`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/N01_number_of_1_bits/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(k)$ where $k$ is the number of set bits in `n` (at most $32$, so $O(1)$ for fixed-width 32-bit integers).
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(1)$.

---

## H. Dry Run
Suppose `n = 11` (`1011_2`):
1. Iteration 1: `n = 1011_2`, `n - 1 = 1010_2` -> `n &= (n - 1)` gives `1010_2` (10), `count = 1`.
2. Iteration 2: `n = 1010_2`, `n - 1 = 1001_2` -> `n &= (n - 1)` gives `1000_2` (8), `count = 2`.
3. Iteration 3: `n = 1000_2`, `n - 1 = 0111_2` -> `n &= (n - 1)` gives `0000_2` (0), `count = 3`.
4. Loop terminates since `n == 0`. Returns `3`.

---

## I. Edge Cases
- **`n = 0`:** Loop does not execute; returns `0`.
- **`n = 1`:** One iteration; returns `1`.
- **`n = 0xFFFFFFFF` (all 32 bits set):** Runs 32 iterations; returns `32`. Since `n` is `uint32_t`, `n - 1` never causes signed integer overflow.

---

## J. Correctness Explanation
Let the binary representation of $n > 0$ be $b_{31}\dots b_{k+1} 1 \underbrace{0\dots 0}_{k}$, where bit $k$ is the least significant set bit. Then $n - 1$ has the form $b_{31}\dots b_{k+1} 0 \underbrace{1\dots 1}_{k}$. Taking the bitwise AND preserves $b_{31}\dots b_{k+1}$ and zeroes out bit $k$ and all lower bits, reducing the number of set bits in $n$ by exactly $1$. Thus, the loop terminates after exactly $\text{popcount}(n)$ iterations.

---

## K. Additional Learning Information
- **Key Takeaway:** `n &= (n - 1)` is the canonical way to clear the lowest set bit.
- **Pattern:** `P173 · Brian Kernighan's Algorithm`.
- **Common Mistakes:**
  - Using signed `int` and shifting negative numbers right (`>>` on negative `int` is implementation-defined in C++).
  - Forgetting parentheses in bit expressions when combining with comparisons.
- **Interview Tips:** Mention both Kernighan's trick and the follow-up optimization for repeated calls (precomputing an 8-bit or 16-bit lookup table).
- **Related Concepts:** Power of Two (`N02`), Counting Bits (`N03`), Hamming Distance.
