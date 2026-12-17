# A20 · Sort Colors

## A. Problem Information
- **ID:** A20
- **Title:** Sort Colors
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/sort-colors/
- **Topic(s):** Arrays and Hashing, Two Pointers, Sorting
- **Pattern:** P14 · Dutch National Flag / Partition
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `Three pointers low/mid/high; swap with high but do NOT advance mid afterwards.`
- **Hint / What You Learn:** `Three-way partition`
- **Complexity (Excel):** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an array `nums` with `n` objects colored red (`0`), white (`1`), or blue (`2`), sort them **in-place** so that objects of the same color are adjacent, in the order `0`, `1`, `2`. Solve it in a single pass using constant extra space.

- **Input:** `vector<int>& nums` (`1 <= nums.length <= 300`, `nums[i] \in \{0, 1, 2\}`).
- **Output:** `void` (modifies `nums` in-place).
- **Key Observation:** Three distinct values can be partitioned in one pass by maintaining three regions: `[0..low-1]` for `0`s, `[low..mid-1]` for `1`s, and `[high+1..n-1]` for `2`s.

## D. Intuition
This is Edsger Dijkstra's **Dutch National Flag** problem. We use `mid` as the scanner over the unknown region `[mid..high]`:
- If `nums[mid] == 0`: it belongs in the `0`s region, so swap it with `nums[low]`. Because `nums[low]` is guaranteed to be `1` (or `low == mid`), both `low` and `mid` can advance.
- If `nums[mid] == 1`: it is already in the right place; advance `mid`.
- If `nums[mid] == 2`: it belongs at the end, so swap it with `nums[high]` and shrink `high`. **Do not advance `mid`**, because the element swapped in from `high` has not been inspected yet!

## E. Optimal Approach
1. Initialize `low = 0`, `mid = 0`, `high = nums.size() - 1`.
2. While `mid <= high`:
   - `nums[mid] == 0`: `swap(nums[low++], nums[mid++])`.
   - `nums[mid] == 1`: `++mid`.
   - `nums[mid] == 2`: `swap(nums[mid], nums[high--])`.

## F. C++ Solution
Single-pass, in-place three-way partition using `low`, `mid`, and `high` pointers.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A20_sort_colors/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — each iteration either increments `mid` or decrements `high`, so the loop executes at most $n$ times.
- **Auxiliary Space Complexity:** $O(1)$ — three integer pointers only.
- **Total Space Complexity:** $O(n)$ including the input array (in-place).

## H. Dry Run
Input: `nums = [2, 0, 2, 1, 1, 0]`
- `low=0, mid=0, high=5`: `nums[0]=2` $\rightarrow$ swap(0, 5) $\rightarrow$ `[0, 0, 2, 1, 1, 2]`, `high=4`
- `low=0, mid=0, high=4`: `nums[0]=0` $\rightarrow$ swap(0, 0) $\rightarrow$ `[0, 0, 2, 1, 1, 2]`, `low=1, mid=1`
- `low=1, mid=1, high=4`: `nums[1]=0` $\rightarrow$ swap(1, 1) $\rightarrow$ `[0, 0, 2, 1, 1, 2]`, `low=2, mid=2`
- `low=2, mid=2, high=4`: `nums[2]=2` $\rightarrow$ swap(2, 4) $\rightarrow$ `[0, 0, 1, 1, 2, 2]`, `high=3`
- `low=2, mid=2, high=3`: `nums[2]=1` $\rightarrow$ `mid=3`
- `low=2, mid=3, high=3`: `nums[3]=1` $\rightarrow$ `mid=4`
- Loop ends (`mid > high`).

Output: `[0, 0, 1, 1, 2, 2]`.

## I. Edge Cases
- **Single element `[0]`, `[1]`, or `[2]`:** Terminates in 1 step cleanly.
- **Already sorted `[0, 1, 2]`** or **reverse sorted `[2, 1, 0]`:** Correctly partitioned.
- **Only two distinct colors `[2, 0, 2, 0]`:** Works without needing `1`s to be present.

## J. Correctness Explanation
Loop invariant before every iteration:
1. `nums[0 .. low - 1]` are all `0`.
2. `nums[low .. mid - 1]` are all `1`.
3. `nums[mid .. high]` are uninspected.
4. `nums[high + 1 .. n - 1]` are all `2`.

Each branch preserves all four conditions and strictly decreases `high - mid + 1` (the size of the uninspected region). When `mid > high`, the uninspected region is empty and the array is partitioned into `0`s, `1`s, and `2`s.

## K. Additional Learning Information
- **Key Takeaway:** Three-way partitioning sorts an array of 3 distinct keys in a single $O(n)$ pass with $O(1)$ space.
- **Common Mistakes:**
  - Incrementing `mid` after swapping `nums[mid]` with `nums[high]`, which skips inspecting the element that came from `high`.
  - Using `while (mid < high)` instead of `mid <= high`, which misses the final element at `mid == high`.
- **Interview Tips:** Note how this generalizes to 3-way Quicksort (`< pivot`, `== pivot`, `> pivot`) to handle arrays with many duplicate keys in $O(n)$ when all elements are equal.
- **Related Concepts:** Move Zeroes (2-way partition), Quicksort 3-way partition, Partition Array According to Given Pivot.
