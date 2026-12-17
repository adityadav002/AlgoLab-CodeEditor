# N03 · Counting Bits

## A. Problem Information
- **Problem ID:** N03 (Num ID: 294)
- **Title:** Counting Bits
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/counting-bits/
- **Topic(s):** Bit Manipulation, Dynamic Programming
- **Pattern:** P173 · Brian Kernighan's Algorithm, P150 · 1D DP
- **Difficulty:** Foundation (`Easy`)

---

## B. Original Information from Excel
- **Approach:** `x &= x-1 removes the lowest set bit; loop count = number of set bits.`
- **Hint / What You Learn:** `DP on bits`
- **Complexity:** `O(set bits)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given an integer `n`, return an array `ans` of length `n + 1` such that for each `i` ($0 \le i \le n$), `ans[i]` is the number of `1`s in the binary representation of `i`.
- **Input:** `int n` ($0 \le n \le 10^5$).
- **Output:** `std::vector<int>` of size `n + 1`.
- **Key Observations:**
  1. Running Brian Kernighan's algorithm independently for each `i` takes $O(n \log n)$ total time.
  2. Using 1D DP, each number `i >= 1` can reuse the already-computed answer of a strictly smaller number in $O(1)$ time, achieving $O(n)$ total time.

---

## D. Intuition
For any `i >= 1`, `i & (i - 1)` is strictly smaller than `i` and has **exactly one fewer** set bit than `i` (because `i & (i - 1)` drops the lowest set bit). Since we iterate `i` from `1` to `n`, `ans[i & (i - 1)]` is already computed!

---

## E. Optimal Approach
1. Create `ans` of size `n + 1` initialized to `0` (`ans[0] = 0`).
2. For `i = 1` to `n`:
   - `ans[i] = ans[i & (i - 1)] + 1`.
3. Return `ans`.

*Alternative DP recurrence:* `ans[i] = ans[i >> 1] + (i & 1)` (removing the least significant bit instead of the lowest set bit), which also runs in $O(n)$ time.

---

## F. C++ Solution
Combines 1D DP with Brian Kernighan's `i & (i - 1)` transition to compute all `n + 1` popcounts in a single linear pass.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/N03_counting_bits/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — each `i` from `1` to `n` performs $O(1)$ work.
- **Auxiliary Space Complexity:** $O(1)$ excluding the output array `ans`.
- **Total Space Complexity:** $O(n)$ for the output array of size `n + 1`.

---

## H. Dry Run
For `n = 5`:
- `ans[0] = 0`
- `i = 1`: `1 & 0 = 0` -> `ans[1] = ans[0] + 1 = 1`
- `i = 2`: `2 & 1 = 0` -> `ans[2] = ans[0] + 1 = 1`
- `i = 3`: `3 & 2 = 2` -> `ans[3] = ans[2] + 1 = 2`
- `i = 4`: `4 & 3 = 0` -> `ans[4] = ans[0] + 1 = 1`
- `i = 5`: `5 & 4 = 4` -> `ans[5] = ans[4] + 1 = 2`
Result: `[0, 1, 1, 2, 1, 2]`.

---

## I. Edge Cases
- **`n = 0`:** Loop `1 .. 0` does not run; returns `[0]`.
- **`n = 1`:** Returns `[0, 1]`.

---

## J. Correctness Explanation
Base case: `0` has `0` set bits, so `ans[0] = 0` is correct. For any $i \ge 1$, `i & (i - 1)` clears the lowest set bit of $i$, so $0 \le (i \ \& \ (i - 1)) < i$ and $\text{popcount}(i) = \text{popcount}(i \ \& \ (i - 1)) + 1$. By strong induction on $i$, `ans[i]` equals $\text{popcount}(i)$ for all $0 \le i \le n$.

---

## K. Additional Learning Information
- **Key Takeaway:** Bitwise identities like `i & (i - 1)` or `i >> 1` yield $O(n)$ DP transitions over integers.
- **Pattern:** `P173 · Brian Kernighan's Algorithm` + `P150 · 1D DP`.
- **Common Mistakes:**
  - Computing popcount from scratch for each `i` ($O(n \log n)$ instead of $O(n)$).
- **Interview Tips:** Mention both `ans[i & (i - 1)] + 1` and `ans[i >> 1] + (i & 1)` as $O(n)$ DP recurrences.
- **Related Concepts:** Number of 1 Bits (`N01`).
