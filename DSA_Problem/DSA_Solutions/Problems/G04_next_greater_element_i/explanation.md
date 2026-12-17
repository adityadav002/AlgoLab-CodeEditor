# G04 · Next Greater Element I

## A. Problem Information
- **Problem ID:** G04
- **Title:** Next Greater Element I
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/next-greater-element-i/
- **Topic(s):** G Stack and Queue
- **Pattern:** P72 · Next Greater / Smaller Element
- **Difficulty:** Easy

## B. Original Information from Excel
- **Approach:** Monotonic stack of indices; pop while the current element answers them.
- **Hint / What You Learn:** Monotonic stack + map
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
You are given two **distinct** 0-indexed integer arrays `nums1` and `nums2`, where `nums1` is a subset of `nums2`. For each element `nums1[i]`, find its position in `nums2` and determine the **next greater element** to its right in `nums2` (or `-1` if none exists).

- **Input:** `nums1` (`vector<int>`), `nums2` (`vector<int>`).
- **Output:** `vector<int>` of length `nums1.size()`.
- **Constraints:**
  - $1 \le \text{nums1.length} \le \text{nums2.length} \le 1000$.
  - $0 \le \text{nums1[i]}, \text{nums2[i]} \le 10^4$.
  - All integers in `nums1` and `nums2` are unique.
- **Follow-up:** Could you find an $O(\text{nums1.length} + \text{nums2.length})$ solution?

## D. Intuition
Instead of searching linearly to the right in `nums2` for every element of `nums1` ($O(n_1 \cdot n_2)$), we can precompute the next greater element for **every** element in `nums2` in a single pass using a monotonically decreasing stack. Whenever we encounter a value `num` larger than `st.top()`, `num` is the very first element to the right that is greater than `st.top()`, so we record `nextGreater[st.top()] = num` and pop it.

## E. Optimal Approach
1. Initialize `unordered_map<int, int> nextGreater` and `stack<int> st`.
2. Iterate `num` through `nums2`:
   - While `!st.empty() && st.top() < num`:
     - `nextGreater[st.top()] = num`
     - `st.pop()`
   - Push `num` onto `st`.
3. Build `ans` of size `nums1.size()`: for each `num` in `nums1`, append `nextGreater[num]` if present, else `-1`.

**Alternative & Trade-offs:**
- *Brute force:* For each `nums1[i]`, find it in `nums2` and scan right. $O(n_1 \cdot n_2)$ time, $O(1)$ extra space. Monotonic stack + hash map achieves optimal linear time.

## F. C++ Solution
Uses a monotonically decreasing `std::stack<int>` and `std::unordered_map<int, int>` to answer all queries in $O(n_1 + n_2)$ time.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G04_next_greater_element_i/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n_1 + n_2)$ — Each element in `nums2` is pushed and popped at most once ($O(n_2)$), and building `ans` takes $O(n_1)$ average time.
- **Auxiliary Space Complexity:** $O(n_2)$ — The stack and hash map store at most $n_2$ elements.
- **Total Space Complexity:** $O(n_1 + n_2)$ including inputs and output.

## H. Dry Run
`nums1 = [4, 1, 2]`, `nums2 = [1, 3, 4, 2]`.
- `num = 1`: `st = [1]`.
- `num = 3`: `1 < 3` -> `nextGreater[1] = 3`, pop `1`; push `3` -> `st = [3]`.
- `num = 4`: `3 < 4` -> `nextGreater[3] = 4`, pop `3`; push `4` -> `st = [4]`.
- `num = 2`: `4 < 2` false; push `2` -> `st = [4, 2]`.
- Query `nums1`:
  - `4`: not in map -> `-1`
  - `1`: `3`
  - `2`: not in map -> `-1`
- Return `[-1, 3, -1]`.

## I. Edge Cases
- Strictly decreasing `nums2`: Stack never pops; all elements map to `-1`.
- Strictly increasing `nums2`: Every element except the last pops immediately on the next element.
- Single element (`nums1 = [5]`, `nums2 = [5]`): Returns `[-1]`.

## J. Correctness Explanation
**Invariant:** At any point while scanning `nums2`, `st` contains elements whose next greater element has not yet been seen, in strictly decreasing order from bottom to top. If `num` is greater than `st.top()`, `num` is the *first* element after `st.top()` greater than it (otherwise `st.top()` would have been popped earlier). Since all elements in `nums2` are distinct, storing values directly as keys in `nextGreater` is unambiguous.

## K. Additional Learning Information
- **Key Takeaway:** A monotonically decreasing stack finds the next greater element for all elements of an array in $O(n)$ total time.
- **Pattern:** P72 · Next Greater / Smaller Element.
- **Common Mistakes:** Using `<=` instead of `<` (if duplicates existed, though here values are unique); forgetting that elements remaining in `st` at the end have no next greater element (`-1`).
- **Interview Tips:** Note that if `nums2` could contain duplicates, we would store *indices* on the stack instead of values.
- **Related Concepts:** Next Greater Element II (circular array), Daily Temperatures, Largest Rectangle in Histogram.
