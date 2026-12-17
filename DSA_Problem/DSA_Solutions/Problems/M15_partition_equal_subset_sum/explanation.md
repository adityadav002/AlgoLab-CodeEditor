# M15 — Partition Equal Subset Sum

## A. Problem Information
- **ID:** M15 (Num ID: 267)
- **Title:** Partition Equal Subset Sum
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/partition-equal-subset-sum/
- **Topic(s):** Dynamic Programming, Array
- **Primary Pattern:** P154 · Subset Sum
- **Secondary Patterns:** P152 · 0/1 Knapsack
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Boolean knapsack: dp[s] |= dp[s-x]; check parity/target first.`
- **What You Learn:** `Boolean knapsack`
- **Complexity:** `O(n*S)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an integer array `nums`, return `true` if you can partition the array into two subsets such that the sum of the elements in both subsets is equal, or `false` otherwise.

- **Input:** `vector<int>& nums`
- **Output:** `bool`
- **Constraints:**
  - `1 <= nums.length <= 200`
  - `1 <= nums[i] <= 100`
- **Key Observations:**
  - If the total sum `total` is **odd**, an equal integer partition is impossible—immediately return `false`.
  - If `total` is even, the problem reduces to: *Does there exist a subset of `nums` whose sum equals `target = total / 2`?*
  - Each element can be used at most once -> **0/1 Knapsack (Subset Sum)**.

---

## D. Intuition
Let `dp[s]` be a boolean indicating whether a subset sum of `s` is achievable using the elements processed so far.
- Base case: `dp[0] = true` (empty subset has sum 0).
- For each element `num` in `nums`, we can either skip it (`dp[s]` stays as is) or take it (`dp[s - num]` must be `true`):
  $$\text{dp}[s] = \text{dp}[s] \lor \text{dp}[s - \text{num}]$$
- Because each element can only be used **once**, we must iterate `s` **downward** from `target` to `num` so that `dp[s - num]` still reflects the state *before* considering `num`.

---

## E. Optimal Approach
1. Compute `total = accumulate(nums.begin(), nums.end(), 0)`.
2. If `total % 2 != 0`, return `false`.
3. Set `target = total / 2`.
4. Create `vector<uint8_t> dp(target + 1, 0)` (avoids `vector<bool>` bit-packing overhead) and set `dp[0] = 1`.
5. For each `num` in `nums`:
   - If `num > target`, skip it (or even return `false` immediately, since a single element `> total / 2` makes equal partition impossible!).
   - Loop `s` from `target` down to `num`:
     - `dp[s] = dp[s] | dp[s - num];`
   - Early exit: if `dp[target]` is `1`, return `true`.
6. Return `dp[target] != 0`.

---

## F. C++ Solution
Uses 1D 0/1 Subset Sum DP iterating capacity downward, with parity check and early exit.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(n * target)` where `n = nums.size()` and `target = sum(nums) / 2`.
- **Auxiliary Space:** `O(target)` for the `dp` array of size `target + 1`.
- **Total Space:** `O(n + target)`.

---

## H. Dry Run
`nums = [1, 5, 11, 5]`
1. `total = 22` (even), `target = 11`.
2. `dp[0] = 1`, all others `0`.
3. **`num = 1`:** `dp[1] = 1` -> reachable: `{0, 1}`.
4. **`num = 5`:** `dp[6] = 1`, `dp[5] = 1` -> reachable: `{0, 1, 5, 6}`.
5. **`num = 11`:** `dp[11] |= dp[0]` -> `dp[11] = 1`! Early exit returns `true`.

---

## I. Edge Cases
- **Single element** (`[4]`): `total = 4`, `target = 2`. `num = 4 > target`, `dp[2]` stays `0`, returns `false`.
- **Odd total sum** (`[1, 2, 3, 5]`): `total = 11`, returns `false` immediately in `O(n)` time.
- **All equal elements, even count** (`[3, 3, 3, 3]`): Returns `true`.

---

## J. Correctness Explanation
- **Invariant:** After processing the first `k` elements, `dp[s] == 1` iff there exists a subset of `nums[0..k-1]` with sum `s`.
- **Why downward iteration is required:** When updating `dp[s]`, `s - num < s`. Iterating `s` from `target` down to `num` guarantees `dp[s - num]` has not yet been updated for the current `num`, so `num` is used at most once.

---

## K. Additional Learning Information
- **Key Takeaway:** 0/1 Knapsack in 1D **always** iterates capacity **downward**; always check sum parity before running DP on equal-partition problems.
- **Pattern:** `P154 · Subset Sum` / `P152 · 0/1 Knapsack`
- **Common Mistakes:**
  - Iterating `s` upward (`for (int s = num; s <= target; ++s)`), which turns 0/1 knapsack into unbounded knapsack and reuses the same element multiple times.
  - Forgetting the odd-sum check.
- **Interview Tips:** Mention `std::bitset<10001>` as a C++ optimization that speeds up the inner loop by a factor of 64 via word-level bitshifts (`dp |= (dp << num)`).
- **Related Concepts:** Target Sum, Last Stone Weight II, Partition to K Equal Sum Subsets.
