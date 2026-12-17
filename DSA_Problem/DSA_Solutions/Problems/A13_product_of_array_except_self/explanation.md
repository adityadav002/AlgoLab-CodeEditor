# A13 · Product of Array Except Self

## A. Problem Information
- **ID:** A13
- **Title:** Product of Array Except Self
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/product-of-array-except-self/
- **Topic(s):** Arrays and Hashing, Prefix Sum
- **Pattern:** P16 · Prefix/Suffix Two-Pass
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `Compute left-context and right-context arrays separately, then combine (e.g. product except self).`
- **Hint / What You Learn:** `Prefix/suffix two-pass`
- **Complexity (Excel):** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer array `nums`, return an array `answer` such that `answer[i]` equals the product of all elements of `nums` except `nums[i]`, **without using division** and in $O(n)$ time.

- **Input:** `vector<int>& nums` (`2 <= nums.length <= 10^5`, `-30 <= nums[i] <= 30`, guaranteed that every prefix/suffix product fits in a 32-bit signed integer).
- **Output:** `vector<int>` of length `n`.
- **Key Observation:** $\text{answer}[i] = \left(\prod_{j < i} \text{nums}[j]\right) \times \left(\prod_{j > i} \text{nums}[j]\right)$.

## D. Intuition
Division fails when `nums` contains zeros (and is explicitly forbidden). Instead, we can split the product around index `i` into two parts: the **prefix product** of everything to the left of `i`, and the **suffix product** of everything to the right of `i`. Furthermore, instead of allocating separate `left` and `right` arrays, we can write prefix products directly into `result` on a left-to-right pass, and then multiply by a running `suffix` scalar on a right-to-left pass.

## E. Optimal Approach
1. Create `vector<int> result(n, 1)`.
2. **Left-to-right pass:** Maintain `prefix = 1`. For `i = 0 .. n - 1`, set `result[i] = prefix`, then `prefix *= nums[i]`.
3. **Right-to-left pass:** Maintain `suffix = 1`. For `i = n - 1 .. 0`, set `result[i] *= suffix`, then `suffix *= nums[i]`.
4. Return `result`.

## F. C++ Solution
Performs the prefix and suffix passes in-place using only the output vector `result` and two scalar accumulators (`prefix`, `suffix`).

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A13_product_of_array_except_self/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — two linear passes over `nums`.
- **Auxiliary Space Complexity:** $O(1)$ extra space (the output vector `result` does not count toward auxiliary space per the problem's follow-up specification).
- **Total Space Complexity:** $O(n)$ including the output array.

## H. Dry Run
Input: `nums = [1, 2, 3, 4]`
- **Pass 1 (prefix):**
  - `i=0`: `result[0] = 1`, `prefix = 1 * 1 = 1`
  - `i=1`: `result[1] = 1`, `prefix = 1 * 2 = 2`
  - `i=2`: `result[2] = 2`, `prefix = 2 * 3 = 6`
  - `i=3`: `result[3] = 6`, `prefix = 6 * 4 = 24`
  - `result = [1, 1, 2, 6]`
- **Pass 2 (suffix):**
  - `i=3`: `result[3] *= 1` $\rightarrow$ `6`, `suffix = 1 * 4 = 4`
  - `i=2`: `result[2] *= 4` $\rightarrow$ `8`, `suffix = 4 * 3 = 12`
  - `i=1`: `result[1] *= 12` $\rightarrow$ `12`, `suffix = 12 * 2 = 24`
  - `i=0`: `result[0] *= 24` $\rightarrow$ `24`, `suffix = 24 * 1 = 24`

Output: `[24, 12, 8, 6]`.

## I. Edge Cases
- **One zero `[-1, 1, 0, -3, 3]`:** Only the index of `0` gets a non-zero product (`9`); all others become `0`.
- **Two or more zeros `[0, 1, 0]`:** Every index has at least one `0` outside itself, so all outputs are `0`.
- **Length 2 `[a, b]`:** Returns `[b, a]`.
- **Negative numbers:** Multiplied naturally with correct signs.

## J. Correctness Explanation
After Pass 1, `result[i]` holds $\prod_{0 \le j < i} \text{nums}[j]$ (empty product $= 1$ when $i = 0$). During Pass 2, when visiting index $i$, `suffix` holds $\prod_{i < j < n} \text{nums}[j]$ (empty product $= 1$ when $i = n - 1$). Multiplying them gives $\prod_{j \ne i} \text{nums}[j]$.

## K. Additional Learning Information
- **Key Takeaway:** Any associative operation without an inverse (or where division by 0 is disallowed) over "all elements except `i`" can be solved via a prefix pass + suffix pass in $O(n)$ time and $O(1)$ extra space.
- **Common Mistakes:**
  - Using total product divided by `nums[i]` (fails on zeros and violates the problem rule).
  - Updating `prefix` before assigning `result[i]`, which includes `nums[i]` itself.
- **Interview Tips:** Start by explaining the $O(n)$ space `left[]` and `right[]` arrays, then optimize to $O(1)$ auxiliary space by folding `right` into a running scalar.
- **Related Concepts:** Trapping Rain Water (prefix/suffix max), Range Product Queries.
