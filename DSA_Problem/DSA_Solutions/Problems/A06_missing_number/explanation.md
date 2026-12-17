# A06 · Missing Number

## A. Problem Information
- **ID**: A06
- **Title**: Missing Number
- **Platform**: LeetCode
- **URL**: https://leetcode.com/problems/missing-number/
- **Topic(s)**: A Arrays and Hashing
- **Primary Pattern**: P08 · Cyclic Sort
- **Secondary Patterns**: P174 · XOR Properties / Single Number
- **Level / Difficulty**: Foundation / Easy

## B. Original Information from Excel
- **Approach**: Values in 1..n: swap each value to index v-1 using a while loop; the first mismatch reveals the missing/duplicate value.
- **What You Learn (Hint / Learning)**: Index and XOR tricks
- **Complexity**: O(n), O(1)
- **Link Note**: Not provided in Excel.
- **My Notes**: Not provided in Excel.

## C. Problem Understanding
- **What it asks**: Given an array `nums` containing `n` distinct numbers in the range `[0, n]`, return the only number in the range `[0, n]` that is missing from the array.
- **Input / Output**:
  - Input: `vector<int>& nums` of length `n`.
  - Output: `int` (the missing integer in `[0, n]`).
- **Constraints**:
  - `n == nums.length`
  - `1 <= n <= 10^4`
  - `0 <= nums[i] <= n`
  - All numbers in `nums` are unique.
- **Key Observations**:
  - Every integer in `0..n` appears once in the combined collection `{0, 1, ..., n} ∪ nums`, except the missing number which appears only once (in `{0, 1, ..., n}`).
  - XORing a number with itself gives `0` (`x ^ x = 0`), and XORing with `0` leaves it unchanged (`x ^ 0 = x`).

## D. Intuition
If we XOR all indices `0, 1, ..., n` together with all elements `nums[0], ..., nums[n - 1]`, every present number cancels out with its matching index, leaving only the missing number.

## E. Optimal Approach
1. Initialize `ans = n` (since loop indices only cover `0..n - 1`).
2. For `i = 0` to `n - 1`:
   - Update `ans ^= i ^ nums[i]`.
3. Return `ans`.

- **Data Structures**: None (only scalar `int` variables).
- **Alternatives & Trade-offs**:
  - *Cyclic Sort (`O(n)` time, `O(1)` space)*: Place each `nums[i] < n` at index `nums[i]` via swaps, then find the first index where `nums[i] != i` (or return `n`). Modifies the input array.
  - *Gauss Sum (`n * (n + 1) / 2 - sum(nums)`)*: Also `O(n)` time, `O(1)` space, but requires `long long` if `n` is large to avoid overflow.
  - *XOR (`O(n)` time, `O(1)` space)*: Never overflows and does not mutate `nums`.

## F. C++ Solution
Uses the XOR cancellation property in a single pass without modifying `nums`. See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A06_missing_number/solution.cpp).

## G. Complexity Analysis
- **Time Complexity**: $O(n)$ — single loop of `n` iterations.
- **Auxiliary Space Complexity**: $O(1)$ — constant extra variables.
- **Total Space Complexity**: $O(n)$ — including the input array.

## H. Dry Run
Input: `nums = [3, 0, 1]` (`n = 3`)
- Initial: `ans = 3`
- `i = 0`: `ans = 3 ^ 0 ^ 3 = 0`
- `i = 1`: `ans = 0 ^ 1 ^ 0 = 1`
- `i = 2`: `ans = 1 ^ 2 ^ 1 = 2`
- Return `2`.

## I. Edge Cases
- **Missing `0`** (`nums = [1]`): `ans = 1 ^ 0 ^ 1 = 0`.
- **Missing `n`** (`nums = [0, 1]`): `ans = 2 ^ (0 ^ 0) ^ (1 ^ 1) = 2`.
- **Single element** (`nums = [0]`): `ans = 1 ^ 0 ^ 0 = 1`.

## J. Correctness Explanation
By commutativity and associativity of XOR:
$$\text{ans} = \left(\bigoplus_{i=0}^{n} i\right) \oplus \left(\bigoplus_{i=0}^{n-1} \text{nums}[i]\right)$$
Every $k \in \{0, \dots, n\} \setminus \{m\}$ appears once in the first product and once in the second, so $k \oplus k = 0$. The missing number $m$ appears only in the first product, so $\text{ans} = 0 \oplus m = m$.

## K. Additional Learning Information
- **Key Takeaway**: XOR cancellation finds a single missing/unpaired element in $O(n)$ time and $O(1)$ space without overflow or input mutation.
- **Pattern**: P08 · Cyclic Sort / P174 · XOR Properties.
- **Common Mistakes**: Forgetting to include `n` in the XOR (since loop indices only go up to `n - 1`), or integer overflow in `n * (n + 1) / 2` for larger `n`.
- **Interview Tips**: Mention all three $O(n), O(1)$ approaches (XOR, Gauss sum, Cyclic Sort) and explain why XOR avoids overflow and input mutation.
- **Related Concepts**: Find the Duplicate Number, First Missing Positive (Cyclic Sort), Single Number.
