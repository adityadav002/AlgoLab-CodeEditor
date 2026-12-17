# A22: Rotate Array

## A. Problem Information
- **ID:** A22
- **Title:** Rotate Array
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/rotate-array/
- **Topic(s):** Arrays and Hashing, Two Pointers, Math
- **Pattern:** P09 · In-place Array Manipulation
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Reuse the input as workspace (markers, reversals, swaps). Never overwrite data you still need.
- **What You Learn (Hint / Learning):** Reverse-three-times trick
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an integer array `nums`, rotate the array to the right by `k` steps in-place, where `k` is non-negative.

- **Input:** `vector<int>& nums` (`1 <= nums.size() <= 10^5`), `int k` (`0 <= k <= 10^5`)
- **Output:** Modify `nums` in-place (return `void`).
- **Key Observations:**
  - Rotating by `n` steps brings the array back to its original state, so only `k % n` effective right-shifts matter.
  - Rotating right by `k` moves the last `k` elements `[n - k, n - 1]` to the front `[0, k - 1]` and shifts the first `n - k` elements `[0, n - 1 - k]` to `[k, n - 1]`.

---

## D. Intuition
Think of the array as two blocks `AB`, where `A` has length `n - k` and `B` has length `k`. Right-rotating by `k` transforms `AB` into `BA`.
Notice that reversing the entire array turns `AB` into `B^R A^R` (where `X^R` is the reverse of `X`). Reversing each block individually then turns `B^R A^R` into `(B^R)^R (A^R)^R = BA`.

---

## E. Optimal Approach
1. Let `n = nums.size()`. If `n <= 1`, return immediately.
2. Reduce `k = k % n`. If `k == 0`, return immediately.
3. Reverse the entire array `nums[0 .. n - 1]`.
4. Reverse the first `k` elements `nums[0 .. k - 1]`.
5. Reverse the remaining `n - k` elements `nums[k .. n - 1]`.

**Trade-offs / Alternatives:**
- **Extra array:** Copy to a temporary vector at `(i + k) % n` — $O(n)$ time, $O(n)$ space.
- **Cyclic replacements:** Follow permutation cycles of step `k`, tracking `count` of moved elements — $O(n)$ time, $O(1)$ space, but trickier to implement and has worse cache locality than three contiguous reversals.

---

## F. C++ Solution
Uses `std::reverse` three times after normalizing `k %= n` for clean, cache-friendly $O(1)$ space rotation.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A22_rotate_array/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$. Each element is swapped at most twice (once in the full reversal, once in one of the two partial reversals).
- **Auxiliary Space Complexity:** $O(1)$, since reversals are done in-place with two pointers.
- **Total Space Complexity:** $O(n)$ including the input array.

---

## H. Dry Run
Input: `nums = [1, 2, 3, 4, 5, 6, 7]`, `k = 3` (`n = 7`)
1. `k = 3 % 7 = 3`.
2. Reverse all `[0..6]`: `[7, 6, 5, 4, 3, 2, 1]`.
3. Reverse first `k = 3` `[0..2]`: `[5, 6, 7, 4, 3, 2, 1]`.
4. Reverse remaining `[3..6]`: `[5, 6, 7, 1, 2, 3, 4]`.
Result matches right-rotation by 3.

---

## I. Edge Cases
- `k == 0` or `k` is a multiple of `n`: `k % n == 0` → early return, array unchanged.
- `k > n`: `k %= n` handles wrap-around without out-of-bounds iterator access.
- `n == 1`: early return, array unchanged.

---

## J. Correctness Explanation
Let `nums = A + B` where `|A| = n - k` and `|B| = k` (after `k %= n`).
- Step 1: `reverse(A + B)` produces `reverse(B) + reverse(A)` because the element at index `i` moves to `n - 1 - i`; elements originally in `B` (indices `n - k .. n - 1`) move to `0 .. k - 1` in reversed order, and elements in `A` (indices `0 .. n - k - 1`) move to `k .. n - 1` in reversed order.
- Step 2: `reverse(nums[0..k-1])` restores `B` in `[0 .. k - 1]`.
- Step 3: `reverse(nums[k..n-1])` restores `A` in `[k .. n - 1]`.
Thus the final array is `B + A`, which is the exact right rotation by `k`.

---

## K. Additional Learning Information
- **Key Takeaway:** Block swapping `(A, B) -> (B, A)` in-place can always be done with three reversals: `(A^R B^R)^R = B A`.
- **Pattern:** In-place Array Manipulation.
- **Common Mistakes:**
  - Forgetting `k %= n` when `k >= n`, which causes `nums.begin() + k` to go past `nums.end()` (undefined behavior).
  - Rotating left instead of right (for left rotation by `k`, reverse `[0..k-1]`, `[k..n-1]`, then `[0..n-1]`).
- **Interview Tips:** Mention all three approaches (extra array, cyclic replacements, three reversals) and explain why three reversals is preferred in practice (simple, $O(1)$ space, sequential memory access).
- **Related Concepts:** `Reverse Words in a String`, `Rotate List`, `std::rotate`.
