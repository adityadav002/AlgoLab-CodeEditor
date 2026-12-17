# C03 · Contains Duplicate II

## A. Problem Information
- **ID:** C03
- **Title:** Contains Duplicate II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/contains-duplicate-ii/
- **Topic(s):** Arrays, Hash Set, Sliding Window
- **Pattern:** P30 · Fixed-Size Sliding Window (Secondary: P01 · Hash Map / Set)
- **Difficulty:** Easy

## B. Original Information from Excel
- **Approach:** Build the first window, then slide: add a[i], remove a[i-k]. Handle n < k.
- **What You Learn (Hint / Learning):** Window as a set
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given an integer array `nums` and an integer `k`, return `true` if there are two distinct indices `i` and `j` in the array such that `nums[i] == nums[j]` and `abs(i - j) <= k`.
- **Input / Output:**
  - Input: `vector<int>& nums`, `int k`
  - Output: `bool`
- **Constraints:**
  - $1 \le \text{nums.length} \le 10^5$
  - $-10^9 \le \text{nums}[i] \le 10^9$
  - $0 \le k \le 10^5$
- **Key Observations:**
  1. For a fixed index `i`, we only need to check whether `nums[i]` appeared in the preceding `k` indices `[max(0, i - k), i - 1]`.
  2. A hash set representing this sliding window of size at most `k` gives $O(1)$ average lookup, insertion, and deletion.

## D. Intuition
Instead of storing the last-seen index of every element across the whole array, we only care about elements within distance `k` of the current index `i`. Maintaining an `unordered_set` of the last `k` elements lets us check in $O(1)$ average time whether `nums[i]` is already in the window, and evict `nums[i - k]` once the window exceeds size `k`.

## E. Optimal Approach
1. If `k <= 0`, return `false` (two distinct indices cannot have distance $\le 0$).
2. Initialize an empty `unordered_set<int> window`.
3. For `i = 0` to `n - 1`:
   - If `nums[i]` is already in `window`, return `true`.
   - Insert `nums[i]` into `window`.
   - If `window.size() > k`, erase `nums[i - k]` from `window`.
4. Return `false`.

**Alternatives & Trade-offs:**
- Hash map storing `value -> last_index`: $O(n)$ time, $O(n)$ space. The sliding window set uses $O(\min(n, k))$ space, which is strictly better when $k \ll n$.

## F. C++ Solution
The solution maintains a sliding `unordered_set<int>` of at most `k` elements, checking for duplicates before inserting and evicting `nums[i - k]` when the window size exceeds `k`.

See [solution.cpp](solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ average — each element is inserted and erased at most once in $O(1)$ average time.
- **Auxiliary Space Complexity:** $O(\min(n, k))$ — the set never holds more than `k + 1` elements (and at most `n`).
- **Total Space Complexity:** $O(n)$ — input array plus the sliding set.

## H. Dry Run
Suppose `nums = [1, 2, 3, 1]`, `k = 3`.
- `i = 0 (1)`: not in `{}` -> insert `1` -> `{1}` (size 1 <= 3).
- `i = 1 (2)`: not in `{1}` -> insert `2` -> `{1, 2}` (size 2 <= 3).
- `i = 2 (3)`: not in `{1, 2}` -> insert `3` -> `{1, 2, 3}` (size 3 <= 3).
- `i = 3 (1)`: `1` is in `{1, 2, 3}` -> return `true`.

## I. Edge Cases
- **`k = 0`:** Handled by `if (k <= 0) return false;`.
- **`k >= n`:** Window never evicts; checks if any duplicate exists in the whole array.
- **Single element (`n = 1`):** Loop inserts one element and finishes, returning `false`.
- **Negative / extreme `int` values:** `unordered_set<int>` handles `[-10^9, 10^9]` directly.

## J. Correctness Explanation
Before processing index `i`, `window` contains the exact set of values in `nums[max(0, i - k) .. i - 1]` (all unique, otherwise we would have already returned `true`). If `nums[i]` is in `window`, there exists `j in [max(0, i - k), i - 1]` with `nums[j] == nums[i]` and `0 < i - j <= k`. When `window.size() > k`, `i >= k` and `nums[i - k]` is no longer within distance `k` of any future index `i' >= i + 1`, so erasing it preserves the invariant.

## K. Additional Learning Information
- **Key Takeaway:** Pairing a fixed-size sliding window with a hash set bounds space to $O(\min(n, k))$ instead of $O(n)$.
- **Pattern:** P30 · Fixed-Size Sliding Window + P01 · Hash Map / Set.
- **Common Mistakes:**
  - Forgetting `k == 0` (if you insert before checking or don't guard `k == 0`, you might erase `nums[i - 0]` or behave unexpectedly).
  - Evicting `nums[i - k]` *before* checking `window.count(nums[i])` when `window` has size `k` (here we check first, insert, then evict if `size > k`, which is clean and bug-free).
- **Interview Tips:** Point out the space improvement from $O(n)$ (hash map) to $O(\min(n, k))$ (sliding window set).
- **Related Concepts:** Contains Duplicate (LC 217), Contains Duplicate III (LC 220, balanced BST / bucketing).
