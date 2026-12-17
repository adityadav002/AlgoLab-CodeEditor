# C14 · Longest Continuous Subarray With Absolute Diff <= Limit

## A. Problem Information
- **ID:** C14
- **Title:** Longest Continuous Subarray With Absolute Diff <= Limit
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/
- **Topic(s):** Sliding Window, Monotonic Queue, Array, Deque
- **Pattern:** P35 · Monotonic Deque Window
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `Keep INDICES with monotone values; pop back when dominated, pop front when out of the window.`
- **What You Learn (Hint / Learning):** `Two monotonic deques`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an array of integers `nums` and an integer `limit`, return the size of the **longest non-empty subarray** such that the absolute difference between any two elements of this subarray is less than or equal to `limit`.

**Input:** `vector<int>& nums`, `int limit` (`1 <= nums.length <= 10^5`, `1 <= nums[i] <= 10^9`, `0 <= limit <= 10^9`).
**Output:** `int` — maximum length of a valid contiguous subarray.

**Key Observations:**
- The maximum absolute difference between any two elements in a subarray is simply `max(subarray) - min(subarray)`.
- This condition is **monotonic**: if a subarray `[left, right]` has `max - min <= limit`, any subsegment of it also has `max - min <= limit`.

---

## D. Intuition
Because the condition is monotonic, we can use a variable-size sliding window `[left, right]`. To check `max - min <= limit` in $O(1)$ amortized time as the window expands and shrinks, we maintain two monotonic deques storing **indices**:
1. `maxDq`: indices whose values are in strictly decreasing order, so `nums[maxDq.front()]` is the current window's maximum.
2. `minDq`: indices whose values are in strictly increasing order, so `nums[minDq.front()]` is the current window's minimum.

Whenever `nums[maxDq.front()] - nums[minDq.front()] > limit`, we advance `left` and pop any front index that falls `< left`.

---

## E. Optimal Approach
1. Initialize two `deque<int>`: `maxDq` and `minDq`, plus `left = 0`, `best = 0`.
2. For `right` from `0` to `n - 1`:
   - Pop from the back of `maxDq` while `nums[maxDq.back()] <= nums[right]`, then push `right`.
   - Pop from the back of `minDq` while `nums[minDq.back()] >= nums[right]`, then push `right`.
   - While `nums[maxDq.front()] - nums[minDq.front()] > limit`:
     - Increment `left`.
     - If `maxDq.front() < left`, `maxDq.pop_front()`.
     - If `minDq.front() < left`, `minDq.pop_front()`.
   - Update `best = max(best, right - left + 1)`.
3. Return `best`.

**Alternatives & Trade-offs:**
- **`std::multiset<int>`:** Gives $O(n \log n)$ time and $O(n)$ space by querying `*rbegin() - *begin()`. Simpler to write, but slower than the $O(n)$ two-deque solution.

---

## F. C++ Solution
Uses two monotonic deques of indices (`maxDq` and `minDq`) to track the window's maximum and minimum in $O(1)$ amortized time per element.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/C14_longest_continuous_subarray_with_absolute_diff_limit/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n = \text{nums.size()}$. Each index is pushed to and popped from `maxDq` and `minDq` at most once, and `left` advances at most $n$ times.
- **Auxiliary Space Complexity:** $O(n)$ in the worst case for the two deques.
- **Total Space Complexity:** $O(n)$ including the input vector `nums`.

---

## H. Dry Run
Input: `nums = [8, 2, 4, 7]`, `limit = 4`

- `right = 0` (`8`): `maxDq=[0(8)]`, `minDq=[0(8)]`, diff `0 <= 4`, `left=0`, `best=1`.
- `right = 1` (`2`): `maxDq=[0(8), 1(2)]`, `minDq=[1(2)]`, diff `8 - 2 = 6 > 4`:
  - `left=1`, `maxDq.front()=0 < 1` -> pop front -> `maxDq=[1(2)]`.
  - diff `2 - 2 = 0 <= 4`. `best = max(1, 1) = 1`.
- `right = 2` (`4`): `maxDq=[2(4)]`, `minDq=[1(2), 2(4)]`, diff `4 - 2 = 2 <= 4`, `best=2`.
- `right = 3` (`7`): `maxDq=[3(7)]`, `minDq=[1(2), 2(4), 3(7)]`, diff `7 - 2 = 5 > 4`:
  - `left=2`, `minDq.front()=1 < 2` -> pop front -> `minDq=[2(4), 3(7)]`.
  - diff `7 - 4 = 3 <= 4`. `best = max(2, 2) = 2`.

Output: `2`.

---

## I. Edge Cases
- **`limit == 0`:** Only subarrays of identical elements are valid.
- **Single element (`n = 1`):** Diff is `0 <= limit`, returns `1`.
- **Large values (`10^9`):** Subtracting as `long long` prevents signed overflow if negative values were ever present.

---

## J. Correctness Explanation
**Invariant:** At every iteration, `maxDq` stores a decreasing-value subsequence of indices in `[left, right]` including the maximum of `nums[left..right]` at `maxDq.front()`, and `minDq` stores an increasing-value subsequence of indices in `[left, right]` including the minimum of `nums[left..right]` at `minDq.front()`.
- Popping dominated elements from the back is safe because an older element that is $\le$ (for max) or $\ge$ (for min) the new element `nums[right]` will expire earlier and can never be the window extremum while `right` is in the window.
- Shrinking `left` until `max - min <= limit` guarantees `left` is the smallest valid start for `right`.

---

## K. Additional Learning Information
- **Key Takeaway:** Combine variable-size sliding window with two monotonic deques to maintain `max - min` in $O(1)$ amortized time.
- **Pattern:** P35 · Monotonic Deque Window.
- **Common Mistakes:**
  - Storing values instead of indices in the deques, making it impossible to know when an element falls out of `[left, right]` when duplicates exist.
  - Using `if` instead of `while` when shrinking `left`.
- **Interview Tips:** Contrast the $O(n)$ two-deque approach with the $O(n \log n)$ `multiset` approach; interviewers often ask for the $O(n)$ optimization.
- **Related Concepts:** Sliding Window Maximum (LC 239), Shortest Subarray with Sum at Least K (LC 862).
