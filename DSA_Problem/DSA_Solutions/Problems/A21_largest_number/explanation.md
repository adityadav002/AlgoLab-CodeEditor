# A21: Largest Number

## A. Problem Information
- **ID:** A21
- **Title:** Largest Number
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/largest-number/
- **Topic(s):** Arrays and Hashing, Strings, Greedy, Sorting
- **Pattern:** P07 · Sorting-Based Patterns (Secondary: P128 · Exchange Argument)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Sort so related items become adjacent (duplicates, overlaps, neighbours). Pick the right key and handle ties.
- **What You Learn (Hint / Learning):** Custom comparator
- **Complexity:** `O(n log n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given a list of non-negative integers `nums`, arrange them such that they form the largest possible number and return it as a string. Because the result may be very large, it must be returned as a string rather than an integer.

- **Input:** `vector<int>& nums` (`1 <= nums.size() <= 100`, `0 <= nums[i] <= 10^9`)
- **Output:** `string` representing the largest concatenated number (no leading zeros unless the number itself is `"0"`).
- **Key Observations:**
  - Standard numeric sorting or standard lexicographical string sorting fails: e.g., `"9"` vs `"34"` works lexicographically, but `"3"` vs `"30"` fails lexicographically (`"30" > "3"`, yet `"330" > "303"`).
  - For any two numbers represented as strings `a` and `b`, placing `a` before `b` yields `a + b`, whereas placing `b` before `a` yields `b + a`. Both concatenations have the exact same length `|a| + |b|`, so lexicographical comparison of `a + b` and `b + a` directly equals numerical comparison.

---

## D. Intuition
Suppose we have two adjacent strings `a` and `b` in our final arrangement. If `b + a > a + b`, swapping `a` and `b` strictly increases the overall concatenated number without changing the prefix before them or the suffix after them. By this exchange argument, we want `a` to precede `b` whenever `a + b > b + a`.

---

## E. Optimal Approach
1. Convert every integer in `nums` to its string representation and store in `strs`.
2. Sort `strs` using the custom comparator:
   ```cpp
   [](const string& a, const string& b) {
       return a + b > b + a;
   }
   ```
3. Handle the all-zeros edge case: if `strs[0] == "0"`, every subsequent string must also be `"0"`, so return `"0"` immediately instead of `"00...0"`.
4. Concatenate all strings in `strs` and return the result.

**Trade-offs / Alternatives:**
- Comparing `a + b` and `b + a` creates temporary strings of length up to 20 (since `nums[i] <= 10^9`). One can avoid allocations by comparing character-by-character using modular/virtual indexing over `a` followed by `b` vs `b` followed by `a`, though for `n <= 100` and `<= 10` digits, `a + b > b + a` is much cleaner and virtually instantaneous.

---

## F. C++ Solution
The solution converts integers to strings, sorts with the pairwise concatenation comparator `a + b > b + a`, guards against `"00...0"`, and concatenates the sorted strings.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A21_largest_number/solution.cpp).

---

## G. Complexity Analysis
Let $n$ be the number of elements in `nums` and $k$ be the maximum number of digits per number ($k \le 10$ for 32-bit integers).
- **Time Complexity:** $O(n \log n \cdot k)$. `std::sort` performs $O(n \log n)$ comparisons, and each comparison constructs and compares strings of length at most $2k$.
- **Auxiliary Space Complexity:** $O(n \cdot k)$ to store the string representations (plus $O(\log n)$ stack space for `std::sort`).
- **Total Space Complexity:** $O(n \cdot k)$ including the output string.

---

## H. Dry Run
Input: `nums = [3, 30, 34, 5, 9]`
1. Convert to strings: `strs = ["3", "30", "34", "5", "9"]`.
2. Pairwise comparisons during sort:
   - `"9"` vs `"5"`: `"95" > "59"` → `"9"` before `"5"`.
   - `"34"` vs `"3"`: `"343" > "334"` → `"34"` before `"3"`.
   - `"3"` vs `"30"`: `"330" > "303"` → `"3"` before `"30"`.
3. Sorted `strs`: `["9", "5", "34", "3", "30"]`.
4. `strs[0]` is `"9"` (not `"0"`).
5. Concatenate: `"9534330"`.

---

## I. Edge Cases
- **All zeros:** `nums = [0, 0, 0]` → sorted is `["0", "0", "0"]`; checking `strs[0] == "0"` returns `"0"` instead of `"000"`.
- **Single element:** `nums = [0]` → returns `"0"`; `nums = [42]` → returns `"42"`.
- **Prefix ties:** `nums = [3, 30]` → `"330" > "303"` → `"330"`.
- **Equal elements:** `nums = [12, 12]` → `"1212" > "1212"` is `false`, satisfying strict weak ordering.

---

## J. Correctness Explanation
For the custom comparator $\prec$ defined by $a \prec b \iff a + b > b + a$ to be valid with `std::sort`, it must define a **strict weak ordering**:
1. **Irreflexivity:** $a + a > a + a$ is always false.
2. **Asymmetry:** If $a + b > b + a$, then $b + a > a + b$ is false.
3. **Transitivity:** Viewing strings as base-$10$ integers, $a + b = a \cdot 10^{|b|} + b$. Thus $a + b > b + a \iff \frac{a}{10^{|a|}-1} > \frac{b}{10^{|b|}-1}$ (for non-zero values; $0$ has ratio $0$). Because real-number inequality is transitive, $\prec$ is transitive (and equivalence $a + b == b + a$ is also transitive).

By the exchange argument, any inversion with respect to $\prec$ can be swapped to strictly increase (or preserve) the resulting number, proving the sorted order is globally optimal.

---

## K. Additional Learning Information
- **Key Takeaway:** When combining items into an optimal sequence, test whether swapping two adjacent items gives a clean local comparison rule, and verify transitivity of that rule.
- **Pattern:** Sorting with a custom comparator + Exchange Argument.
- **Common Mistakes:**
  - Using `>=` instead of `>` in the `std::sort` comparator (violates strict weak ordering and causes undefined behavior / crashes).
  - Forgetting the `"00...0"` → `"0"` edge case.
  - Trying to convert the final string to an `int` or `long long` (overflows for large inputs).
- **Interview Tips:** Mention why transitivity holds (via the $\frac{x}{10^{|x|}-1}$ interpretation) if asked to prove correctness.
- **Related Concepts:** Greedy exchange arguments, Minimum/Maximum number formation, `Smallest String With Given Numeric Value`, `Lexicographically Smallest` problems.
