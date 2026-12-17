# C12 · Count Number of Nice Subarrays

## A. Problem Information
- **ID:** C12
- **Title:** Count Number of Nice Subarrays
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/count-number-of-nice-subarrays/
- **Topic(s):** Sliding Window, Array, Math, Prefix Sum
- **Pattern:** P33 · At Most K / Exactly K
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `exactly(K) = atMost(K) - atMost(K-1); count subarrays by adding r-l+1 per step.`
- **What You Learn (Hint / Learning):** `atMost(k) - atMost(k-1)`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an array of integers `nums` and an integer `k`, a continuous subarray is called **nice** if there are `k` odd numbers in it. Return the number of **nice** subarrays.

**Input:** `vector<int>& nums`, `int k` (`1 <= nums.length <= 50000`, `1 <= nums[i] <= 10^5`, `1 <= k <= nums.length`).
**Output:** `int` — total number of contiguous subarrays containing exactly `k` odd numbers.

**Key Observations:**
- Even numbers contribute `0` to the odd count; odd numbers contribute `1`.
- Directly counting subarrays with *exact* `k` odds using a single two-pointer window is awkward because expanding `right` across even numbers creates multiple valid `left` positions.
- However, counting subarrays with **at most `k`** odd numbers is monotonic and easy with a standard sliding window!

---

## D. Intuition
Any subarray with **exactly** `k` odd numbers is counted in `atMost(k)` and **not** counted in `atMost(k - 1)`. Meanwhile, every subarray with $\le k - 1$ odd numbers is counted in both and cancels out:
$$\text{exactly}(k) = \text{atMost}(k) - \text{atMost}(k - 1)$$

For `atMost(k)`, at each `right` index, once `left` is shrunk until `nums[left..right]` has $\le k$ odd numbers, every subarray ending at `right` and starting at any index in `[left, right]` also has $\le k$ odd numbers. There are `right - left + 1` such subarrays.

---

## E. Optimal Approach
1. Define a helper `countAtMost(nums, k)`:
   - If `k < 0`, return `0`.
   - Maintain `left = 0`, `oddCount = 0`, `total = 0`.
   - For `right` from `0` to `n - 1`:
     - Add `nums[right] & 1` to `oddCount`.
     - While `oddCount > k`, subtract `nums[left] & 1` from `oddCount` and increment `left`.
     - Add `right - left + 1` to `total`.
   - Return `total`.
2. Return `countAtMost(nums, k) - countAtMost(nums, k - 1)`.

**Alternatives & Trade-offs:**
- **Prefix Sum + Frequency Array/Map:** Treating odd as `1` and even as `0`, count prefix sums equal to `curr - k`. This takes $O(n)$ time and $O(n)$ space, whereas `atMost(k) - atMost(k - 1)` takes $O(n)$ time and $O(1)$ auxiliary space.

---

## F. C++ Solution
Uses the `atMost(k) - atMost(k - 1)` sliding-window decomposition with `long long` accumulation to prevent intermediate overflow.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/C12_count_number_of_nice_subarrays/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n = \text{nums.size()}$. Each call to `countAtMost` performs one pass with `left` and `right` moving at most $n$ steps each.
- **Auxiliary Space Complexity:** $O(1)$, using only a few scalar variables.
- **Total Space Complexity:** $O(n)$ including the input vector `nums`.

---

## H. Dry Run
Input: `nums = [1, 1, 2, 1, 1]`, `k = 3`

- `countAtMost(nums, 3)`:
  - `right=0` (`1`): `odd=1, left=0`, add `1` (`total=1`)
  - `right=1` (`1`): `odd=2, left=0`, add `2` (`total=3`)
  - `right=2` (`2`): `odd=2, left=0`, add `3` (`total=6`)
  - `right=3` (`1`): `odd=3, left=0`, add `4` (`total=10`)
  - `right=4` (`1`): `odd=4 > 3` -> shrink `left` to `1` (`odd=3`), add `4` (`total=14`)
- `countAtMost(nums, 2)`:
  - `right=0` (`1`): `odd=1, left=0`, add `1` (`total=1`)
  - `right=1` (`1`): `odd=2, left=0`, add `2` (`total=3`)
  - `right=2` (`2`): `odd=2, left=0`, add `3` (`total=6`)
  - `right=3` (`1`): `odd=3 > 2` -> shrink `left` to `1` (`odd=2`), add `3` (`total=9`)
  - `right=4` (`1`): `odd=3 > 2` -> shrink `left` to `2` (`odd=2`), add `3` (`total=12`)
- Result: `14 - 12 = 2`.

---

## I. Edge Cases
- **All even numbers (`[2, 4, 6], k = 1`):** `countAtMost(1) = 6`, `countAtMost(0) = 6`, result `0`.
- **All odd numbers (`[1, 1, 1], k = 3`):** `countAtMost(3) = 6`, `countAtMost(2) = 5`, result `1`.
- **`k = 1`:** Calls `countAtMost(0)`, which handles `k = 0` cleanly (counts all-even subarrays).

---

## J. Correctness Explanation
**Invariant:** In `countAtMost(nums, k)`, after the `while` loop at index `right`, `left` is the smallest index such that `nums[left..right]` has $\le k$ odd numbers.
- Since all counts are non-negative, any suffix `nums[i..right]` with `left <= i <= right` also has $\le k$ odd numbers, and any `i < left` has $> k$ odd numbers.
- Thus `right - left + 1` counts the exact number of valid subarrays ending at `right`.
- Summing over all `right` gives the exact count of subarrays with $\le k$ odd numbers, and subtracting `countAtMost(k - 1)` isolates those with exactly `k` odd numbers.

---

## K. Additional Learning Information
- **Key Takeaway:** Whenever a subarray condition is non-monotonic for "exactly $K$" but monotonic for "at most $K$", use `atMost(K) - atMost(K - 1)`.
- **Pattern:** P33 · At Most K / Exactly K.
- **Common Mistakes:**
  - Using `right - left` instead of `right - left + 1`.
  - Integer overflow if `n` is large (using `long long` in `countAtMost` is good defensive practice).
- **Interview Tips:** Mention both the $O(1)$-space sliding window approach and the $O(n)$-space prefix-sum approach, and explain why sliding window works here (non-negative odd indicators).
- **Related Concepts:** Subarrays with K Different Integers (LC 992), Binary Subarrays With Sum (LC 930).
