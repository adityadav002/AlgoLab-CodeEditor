# A16 · Subarray Sums Divisible by K

## A. Problem Information
- **ID:** A16
- **Title:** Subarray Sums Divisible by K
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/subarray-sums-divisible-by-k/
- **Topic(s):** Arrays and Hashing, Prefix Sum, Math
- **Pattern:** P04 · Prefix Sum + Hash Map (Secondary: P183 · Modular Arithmetic)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `Seed map {0:1}; at each index add map[prefix-K] to the count, then record prefix. For longest, store the FIRST index only.`
- **Hint / What You Learn:** `Prefix modulo`
- **Complexity (Excel):** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer array `nums` and an integer `k`, return the number of non-empty contiguous subarrays that have a sum divisible by `k`.

- **Input:** `vector<int>& nums` (`1 <= nums.length <= 3 * 10^4`, `-10^4 <= nums[i] <= 10^4`), `int k` (`2 <= k <= 10^4`).
- **Output:** `int` — count of subarrays whose sum is divisible by `k`.
- **Key Observation:** $(P[r+1] - P[l]) \bmod k = 0 \iff P[r+1] \bmod k = P[l] \bmod k$ (using canonical non-negative remainders in $[0, k-1]$).

## D. Intuition
Two prefix sums $P[l]$ and $P[r+1]$ yield a subarray sum divisible by $k$ if and only if they leave the **exact same remainder** when divided by $k$. Instead of storing full prefix sums in a hash map, we only need to count how many times each remainder $0, 1, \dots, k-1$ has appeared so far—which fits in a simple array of size $k$.

## E. Optimal Approach
1. Create a frequency array `vector<int> modCount(k, 0)` and seed `modCount[0] = 1`.
2. Initialize `prefixMod = 0` and `totalSubarrays = 0`.
3. For each `x` in `nums`:
   - Update `prefixMod = ((prefixMod + x) % k + k) % k` so negative sums still map to $[0, k-1]$.
   - Add `modCount[prefixMod]` to `totalSubarrays`.
   - Increment `modCount[prefixMod]`.
4. Return `totalSubarrays`.

## F. C++ Solution
Uses a flat `vector<int> modCount(k, 0)` instead of `unordered_map` for $O(1)$ worst-case lookup and normalizes C++'s truncated `%` operator for negative values.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A16_subarray_sums_divisible_by_k/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n + k)$ — $O(k)$ to initialize `modCount`, then $O(n)$ for a single pass over `nums`.
- **Auxiliary Space Complexity:** $O(k)$ for the remainder frequency table.
- **Total Space Complexity:** $O(n + k)$ including the input array.

## H. Dry Run
Input: `nums = [4, 5, 0, -2, -3, 1], k = 5`
- Initial: `modCount = [1, 0, 0, 0, 0]`, `prefixMod = 0`, `total = 0`
- `4`: `prefixMod = 4`, `total += 0` (0), `modCount[4] = 1`
- `5`: `prefixMod = 4`, `total += 1` (1), `modCount[4] = 2`
- `0`: `prefixMod = 4`, `total += 2` (3), `modCount[4] = 3`
- `-2`: `prefixMod = 2`, `total += 0` (3), `modCount[2] = 1`
- `-3`: `prefixMod = (-1 % 5 + 5) % 5 = 4`, `total += 3` (6), `modCount[4] = 4`
- `1`: `prefixMod = 0`, `total += 1` (7), `modCount[0] = 2`

Output: `7`.

## I. Edge Cases
- **Negative elements (e.g., `[-1, 2, 9], k = 2`):** In C++, `-1 % 2 == -1`, whereas `1 % 2 == 1`. Normalizing with `((... % k) + k) % k` ensures `-1` and `1` both map to remainder `1`.
- **Large `nums[i]` / `prefixMod`:** Because we reduce modulo `k` at every step, `prefixMod + x` stays within $[-10^4, 2 \cdot 10^4]$, never overflowing `int`.
- **All zeros `[0, 0, 0], k = 2`:** Every subarray sums to `0`, giving `1 + 2 + 3 = 6`.

## J. Correctness Explanation
By modular arithmetic, $k \mid (P[r+1] - P[l]) \iff P[r+1] \equiv P[l] \pmod k$. Canonicalizing residues to $\{0, 1, \dots, k-1\}$ gives a bijection with congruence classes modulo $k$. At index $r$, `modCount[prefixMod]` holds the exact number of earlier prefixes $l \in [0, r]$ in the same congruence class, so summing over $r$ counts every valid subarray once.

## K. Additional Learning Information
- **Key Takeaway:** When divisibility by $k$ is required, store prefix sums modulo $k$ (and always normalize negative remainders in C++/Java).
- **Common Mistakes:**
  - Writing `(prefix + x) % k` without `+ k) % k`, causing out-of-bounds negative array indexing or missed matches when `nums` has negatives.
  - Forgetting `modCount[0] = 1`.
- **Interview Tips:** Point out why `vector<int>(k)` beats `unordered_map` here ($k \le 10^4$ is small and gives true $O(1)$ worst-case access).
- **Related Concepts:** Continuous Subarray Sum (multiple of $k$ with length $\ge 2$), Subarray Sum Equals K (A14).
