# N05 · Single Number

## A. Problem Information
- **Problem ID:** N05 (Num ID: 296)
- **Title:** Single Number
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/single-number/
- **Topic(s):** Bit Manipulation, Array
- **Pattern:** P174 · XOR Properties / Single Number
- **Difficulty:** Easy

---

## B. Original Information from Excel
- **Approach:** `Pairs cancel; split into groups by a set bit for two uniques; per-bit counting mod 3 for triples.`
- **Hint / What You Learn:** `XOR cancellation`
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given a non-empty array of integers `nums`, every element appears **twice** except for one element which appears **once**. Find and return that single element.
- **Input:** `std::vector<int>& nums` ($1 \le \text{nums.size()} \le 3 \times 10^4$, $-3 \times 10^4 \le \text{nums}[i] \le 3 \times 10^4$).
- **Output:** `int` — the unique element.
- **Key Observations:**
  1. Sorting takes $O(n \log n)$ time, and a hash set/map takes $O(n)$ extra space.
  2. The problem requires linear runtime $O(n)$ and constant extra space $O(1)$.

---

## D. Intuition
Bitwise XOR (`^`) has three key algebraic properties:
1. **Self-inverse:** $x \oplus x = 0$
2. **Identity:** $x \oplus 0 = x$
3. **Commutative and Associative:** order of operations does not matter.

If we XOR all numbers in `nums`, every paired number cancels out to `0`, leaving only the single unique number.

---

## E. Optimal Approach
1. Initialize `ans = 0`.
2. Iterate through every `x` in `nums` and compute `ans ^= x`.
3. Return `ans`.

---

## F. C++ Solution
Single-pass XOR accumulation in $O(n)$ time and $O(1)$ space.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/N05_single_number/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is `nums.size()`.
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(n)$ for the input array, $O(1)$ extra space.

---

## H. Dry Run
Suppose `nums = [4, 1, 2, 1, 2]`:
- Start: `ans = 0`
- `x = 4`: `ans = 0 ^ 4 = 4`
- `x = 1`: `ans = 4 ^ 1 = 5`
- `x = 2`: `ans = 5 ^ 2 = 7`
- `x = 1`: `ans = 7 ^ 1 = 6`
- `x = 2`: `ans = 6 ^ 2 = 4`
Returns `4`.

---

## I. Edge Cases
- **Single element (`nums = [7]`):** `0 ^ 7 = 7`.
- **Negative numbers or `0`:** XOR works bit-by-bit on two's complement representations, so negative values and `0` cancel identically.

---

## J. Correctness Explanation
By commutativity and associativity of XOR, we can group identical elements together:
$$(x_1 \oplus x_1) \oplus (x_2 \oplus x_2) \oplus \dots \oplus (x_k \oplus x_k) \oplus u = 0 \oplus 0 \oplus \dots \oplus 0 \oplus u = u.$$
Thus, `ans` is guaranteed to equal the unique element `u`.

---

## K. Additional Learning Information
- **Key Takeaway:** XOR is the go-to $O(1)$-space tool for cancelling duplicate pairs.
- **Pattern:** `P174 · XOR Properties / Single Number`.
- **Common Mistakes:**
  - Trying to sum and subtract (fails without knowing the set of distinct elements).
- **Interview Tips:** Be ready for the immediate follow-ups: Single Number II (triples, `N06`) and Single Number III (two unique numbers, `N07`).
- **Related Concepts:** Missing Number, Single Number II (`N06`), Single Number III (`N07`).
