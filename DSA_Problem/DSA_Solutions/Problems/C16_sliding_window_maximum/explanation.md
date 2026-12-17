# C16 · Sliding Window Maximum

## A. Problem Information
- **ID:** C16
- **Title:** Sliding Window Maximum
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/sliding-window-maximum/
- **Topic(s):** Sliding Window, Monotonic Queue, Array, Deque
- **Pattern:** P35 · Monotonic Deque Window
- **Difficulty:** Hard (Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** `Keep INDICES with monotone values; pop back when dominated, pop front when out of the window.`
- **What You Learn (Hint / Learning):** `Deque of indices`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given an array of integers `nums`, and there is a sliding window of size `k` moving from the very left of the array to the very right. You can only see the `k` numbers in the window. Each time the sliding window moves right by one position, return the max value in the window.

**Input:** `vector<int>& nums`, `int k` (`1 <= nums.length <= 10^5`, `-10^4 <= nums[i] <= 10^4`, `1 <= k <= nums.length`).
**Output:** `vector<int>` of length `n - k + 1` containing the maximum of each window of size `k`.

**Key Observations:**
- If index `j < i` and `nums[j] <= nums[i]`, then `nums[j]` can **never** be the maximum of any current or future window that includes `i` (because `i` is both larger/equal and expires later than `j`).

---

## D. Intuition
Maintain a double-ended queue (`deque<int>`) of **indices** whose corresponding values in `nums` are strictly decreasing from front to back:
- **Front:** holds the index of the maximum element in the current window `[i - k + 1, i]`.
- **Pop front:** when `dq.front() <= i - k` (it has slid out of the window).
- **Pop back:** while `nums[dq.back()] <= nums[i]` (older, smaller-or-equal elements are permanently dominated by `nums[i]`).

---

## E. Optimal Approach
1. Initialize `deque<int> dq` and `vector<int> result` (reserved to `n - k + 1`).
2. For `i` from `0` to `n - 1`:
   - If `!dq.empty() && dq.front() <= i - k`, pop from the front of `dq`.
   - While `!dq.empty() && nums[dq.back()] <= nums[i]`, pop from the back of `dq`.
   - Push `i` to the back of `dq`.
   - If `i >= k - 1`, append `nums[dq.front()]` to `result`.
3. Return `result`.

**Alternatives & Trade-offs:**
- **Max-Heap (`priority_queue<pair<int, int>>`):** $O(n \log n)$ time and $O(n)$ space, lazy deletion of out-of-window elements.
- **Monotonic Deque:** $O(n)$ time and $O(k)$ auxiliary space — strictly optimal.

---

## F. C++ Solution
Uses a monotonic decreasing `std::deque<int>` of indices, reserving the output vector upfront to avoid reallocations.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/C16_sliding_window_maximum/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n = \text{nums.size()}$. Each index is pushed onto `dq` once and popped at most once.
- **Auxiliary Space Complexity:** $O(k)$ for the deque (at most `k` indices are in `dq` at any time).
- **Total Space Complexity:** $O(n)$ including the input array and the `n - k + 1` output array.

---

## H. Dry Run
Input: `nums = [1, 3, -1, -3, 5, 3, 6, 7]`, `k = 3`

| `i` | `nums[i]` | Pop front? | Pop back? | `dq` (indices) | Window max (`i >= 2`) |
|---|---|---|---|---|---|
| 0 | 1 | - | - | `[0]` | - |
| 1 | 3 | - | `0(1)<=3` | `[1]` | - |
| 2 | -1 | - | - | `[1, 2]` | `nums[1] = 3` |
| 3 | -3 | - | - | `[1, 2, 3]` | `nums[1] = 3` |
| 4 | 5 | `1 <= 1` pop `1` | `3(-3), 2(-1)<=5` | `[4]` | `nums[4] = 5` |
| 5 | 3 | - | - | `[4, 5]` | `nums[4] = 5` |
| 6 | 6 | - | `5(3), 4(5)<=6` | `[6]` | `nums[6] = 6` |
| 7 | 7 | - | `6(6)<=7` | `[7]` | `nums[7] = 7` |

Output: `[3, 3, 5, 5, 6, 7]`.

---

## I. Edge Cases
- **`k == 1`:** Every element is its own window maximum; returns `nums`.
- **`k == nums.size()`:** Returns a 1-element vector containing `max(nums)`.
- **Strictly decreasing array:** `dq` holds `k` elements, front pops every step after `k - 1`.
- **Strictly increasing array:** `dq` always has size `1`.

---

## J. Correctness Explanation
**Invariant:** After processing index `i`, `dq` contains a strictly increasing sequence of indices in `[max(0, i - k + 1), i]` whose values are strictly decreasing, and every index in `[max(0, i - k + 1), i]` omitted from `dq` is strictly dominated by some later index in `dq` with a greater-or-equal value.
- Therefore, `dq.front()` is always the maximum of the current window `[i - k + 1, i]`.

---

## K. Additional Learning Information
- **Key Takeaway:** A monotonic deque maintains sliding-window extrema in $O(n)$ total time.
- **Pattern:** P35 · Monotonic Deque Window.
- **Common Mistakes:**
  - Storing values instead of indices (cannot check `dq.front() <= i - k` for expiration).
  - Using `<` instead of `<=` when popping dominated elements (works for max value, though `<=` keeps the deque smaller and ensures `dq.front()` is the newest index).
- **Interview Tips:** Explain *why* each element enters and leaves the deque at most once to justify $O(n)$ amortized time.
- **Related Concepts:** Longest Continuous Subarray With Absolute Diff <= Limit (LC 1438), Shortest Subarray with Sum at Least K (LC 862).
