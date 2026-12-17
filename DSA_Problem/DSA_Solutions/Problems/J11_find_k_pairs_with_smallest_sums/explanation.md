# J11 · Find K Pairs with Smallest Sums

## A. Problem Information
- **ID:** J11
- **Title:** Find K Pairs with Smallest Sums
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/find-k-pairs-with-smallest-sums/
- **Topic(s):** Heap / Priority Queue, K-Way Merge
- **Pattern:** P113 · Merge K Sorted
- **Difficulty:** Medium (Level: Medium)

## B. Original Information from Excel
- **Approach:** Heap holds one candidate per list; pop the smallest, push the next from that list.
- **What You Learn (Hint / Learning):** Frontier expansion
- **Complexity:** O(N log k)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given two integer arrays `nums1` and `nums2` sorted in non-decreasing order and an integer `k`, return the `k` pairs `(u, v)` with the smallest sums `u + v`, where `u` is from `nums1` and `v` is from `nums2`.

- **Input:** `vector<int>& nums1`, `vector<int>& nums2`, `int k`.
- **Output:** `vector<vector<int>>` containing the `k` pairs with smallest sums.
- **Constraints:**
  - `1 <= nums1.length, nums2.length <= 10^5`
  - `-10^9 <= nums1[i], nums2[i] <= 10^9`
  - `nums1` and `nums2` are sorted in non-decreasing order.
  - `1 <= k <= 10^4`
  - `k <= nums1.length * nums2.length`
- **Key Observations:**
  - Forming all $n_1 \times n_2$ pairs is $O(n_1 n_2)$, which is up to $10^{10}$ and far too slow.
  - For each fixed `i`, the sequence `(nums1[i] + nums2[0], nums1[i] + nums2[1], ...)` is a sorted virtual list!
  - Finding the `k` smallest sums is equivalent to merging `min(n1, k)` sorted lists and taking the first `k` elements.

## D. Intuition
Think of a 2D grid of pair sums where cell `(i, j)` has value `nums1[i] + nums2[j]`. Both rows and columns are sorted in non-decreasing order. Since `nums1[i] + nums2[0] <= nums1[i] + nums2[j]` for all `j >= 0`, the smallest pair sum overall must be `(0, 0)`. More generally, each row `i` acts as a sorted list, and we only need at most the first `k` rows (since `(i, 0)` for `i >= k` already has at least `k` smaller or equal pairs `(0..k-1, 0)` before it). Maintaining one frontier element per active row in a min-heap lets us extract the next smallest pair and advance that row's pointer.

## E. Optimal Approach
1. **Initialize Min-Heap:** Store tuples `(sum, i, j)` in a min-heap, using `long long` for `sum` to prevent any signed 32-bit overflow.
2. **Seed Frontier:** Push `(nums1[i] + nums2[0], i, 0)` for `i = 0` to `min(nums1.size(), k) - 1`.
3. **Extract & Expand `k` Times:**
   - Pop the smallest `(sum, i, j)`.
   - Append `{nums1[i], nums2[j]}` to `result`.
   - If `j + 1 < nums2.size()`, push `(nums1[i] + nums2[j + 1], i, j + 1)` into the heap.
4. Return `result`.

**Alternative:** Binary search on the `k`-th smallest sum value, then collect pairs with sum `< target` and `== target`. While theoretically interesting, the $k$-way merge heap is simpler, avoids duplicate-sum edge cases, and runs in $O(k \log(\min(n_1, k)))$.

## F. C++ Solution
Uses a `std::priority_queue` min-heap over `tuple<long long, int, int>` to merge the first `min(n1, k)` virtual sorted lists without building the full $n_1 \times n_2$ matrix.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/J11_find_k_pairs_with_smallest_sums/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(k \log(\min(n_1, k)))$ (note: Excel lists $O(N \log k)$ in general K-way merge notation). Seeding takes $O(\min(n_1, k) \log(\min(n_1, k)))$, and each of the $k$ extractions does one pop and at most one push on a heap of size at most $\min(n_1, k)$.
- **Auxiliary Space Complexity:** $O(\min(n_1, k))$ for the min-heap.
- **Total Space Complexity:** $O(\min(n_1, k) + k)$ including the output vector.

## H. Dry Run
Input: `nums1 = [1, 7, 11]`, `nums2 = [2, 4, 6]`, `k = 3`
1. Seed `min(3, 3) = 3` items: `(3, 0, 0)`, `(9, 1, 0)`, `(13, 2, 0)`.
2. Pop `(3, 0, 0)` -> result `[[1, 2]]`. Push `(1+4, 0, 1) = (5, 0, 1)`. Heap: `(5, 0, 1), (9, 1, 0), (13, 2, 0)`.
3. Pop `(5, 0, 1)` -> result `[[1, 2], [1, 4]]`. Push `(1+6, 0, 2) = (7, 0, 2)`. Heap: `(7, 0, 2), (9, 1, 0), (13, 2, 0)`.
4. Pop `(7, 0, 2)` -> result `[[1, 2], [1, 4], [1, 6]]`. `j + 1 == 3` (end of `nums2`). `k` reaches 0.
Return `[[1, 2], [1, 4], [1, 6]]`.

## I. Edge Cases
- **Large negative/positive values (`-10^9` to `10^9`):** Using `long long` for the sum prevents any overflow concern.
- **`k` larger than `nums1.size()`:** `limit = min(nums1.size(), k)` avoids pushing unnecessary rows.
- **`nums1.size() == 1` or `nums2.size() == 1`:** Loop terminates cleanly when `j + 1 == nums2.size()`.
- **Duplicate elements:** Handled naturally because each `(i, j)` pair is generated at most once along row `i`.

## J. Correctness Explanation
Each row `i` is a sorted list `L_i = [nums1[i] + nums2[0], nums1[i] + nums2[1], ...]`. By seeding the heap with the head `(i, 0)` of each list `L_i` (for `i < min(n1, k)`), the heap always contains the smallest unpopped element from every active list. Therefore, the minimum element in the heap is guaranteed to be the globally smallest unpopped pair sum. Also, any row `i >= k` has `nums1[i] + nums2[0] >= nums1[r] + nums2[0]` for all `0 <= r < k`, so at least `k` pairs have sums $\le$ the head of row `i`, meaning rows `i >= k` can never be needed before `k` pairs are found.

## K. Additional Learning Information
- **Key Takeaway:** A Cartesian sum of two sorted arrays is just $n_1$ virtual sorted lists; seed only one element per list (never both `(i+1, j)` and `(i, j+1)` without a visited set) to avoid duplicates.
- **Pattern:** P113 · Merge K Sorted.
- **Common Mistakes:**
  - Expanding both `(i+1, j)` and `(i, j+1)` without a `visited` set, which pushes `(i+1, j+1)` twice and produces duplicate pairs.
  - Seeding all `n1` rows when `n1 = 10^5` and `k = 10`, wasting $O(n_1 \log n_1)$ time.
- **Interview Tips:** Point out why seeding `(0..min(n1,k)-1, 0)` eliminates the need for a `visited` hash set/pair.
- **Related Concepts:** Kth Smallest Element in a Sorted Matrix, Merge K Sorted Lists.
