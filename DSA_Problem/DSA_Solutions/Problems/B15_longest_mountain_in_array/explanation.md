# B15 · Longest Mountain in Array

## A. Problem Information
- **ID:** B15
- **Title:** Longest Mountain in Array
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/longest-mountain-in-array/
- **Topic(s):** Array, Two Pointers, Dynamic Programming, Enumeration
- **Pattern:** P21 · Same-Direction (Reader/Writer)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `'read' scans, 'write' marks the next keep position; copy only wanted elements.`
- **Hint / What You Learn:** `Scan up/down runs`
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** An array `arr` is a **mountain** if `arr.length >= 3` and there exists some peak index `i` (`0 < i < arr.length - 1`) such that:
  - `arr[0] < arr[1] < ... < arr[i - 1] < arr[i]` (strictly increasing)
  - `arr[i] > arr[i + 1] > ... > arr[arr.length - 1]` (strictly decreasing)
  Return the length of the longest **contiguous subarray** that is a mountain, or `0` if none exists.
- **Input / Output:**
  - Input: `vector<int>& arr`
  - Output: `int`
- **Constraints:**
  - `1 <= arr.length <= 10^4`
  - `0 <= arr[i] <= 10^4`
- **Key Observations:**
  - Two adjacent mountains can share a valley element (the end of one mountain's downhill can be the start of the next mountain's uphill).
  - A plateau (`arr[i] == arr[i + 1]`) breaks any uphill or downhill run.

---

## D. Intuition
Use a single forward pointer `i` to scan maximal up-then-down runs:
1. From `start = i`, walk uphill as long as `arr[i] < arr[i + 1]`.
2. If we didn't move (`i == start`), there is no uphill, so advance `++i` and try the next position.
3. Otherwise `peak = i`. Walk downhill as long as `arr[i] > arr[i + 1]`.
4. If we moved downhill (`i > peak`), then `arr[start..i]` is a valid mountain of length `i - start + 1`. Notice `i` is now at the valley, which is the exact candidate `start` for the next mountain!
5. If we didn't move downhill (`i == peak`), then `arr[i] == arr[i + 1]` (or we reached the end), so advance `++i` past the flat step.

---

## E. Optimal Approach
1. Initialize `best = 0`, `i = 0`, `n = arr.size()`.
2. While `i + 1 < n`:
   - `start = i`.
   - Advance `i` while `i + 1 < n && arr[i] < arr[i + 1]`.
   - If `i == start`, `++i; continue;` (no uphill).
   - `peak = i`.
   - Advance `i` while `i + 1 < n && arr[i] > arr[i + 1]`.
   - If `i > peak`, update `best = max(best, i - start + 1)` (leave `i` at valley).
   - Else `++i` (skip plateau at peak).
3. Return `best`.

---

## F. C++ Solution
Single-pass $O(1)$-space scan of uphill and downhill runs without extra `up[]`/`down[]` arrays.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/B15_longest_mountain_in_array/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n = \text{arr.size()}$. Every iteration advances `i` by at least 1, and each element is visited at most twice (once as a valley end and once as the next valley start).
- **Auxiliary Space Complexity:** $O(1)$, using only integer indices.
- **Total Space Complexity:** $O(n)$ for the input array.

---

## H. Dry Run
Example: `arr = [2, 1, 4, 7, 3, 2, 5]`
1. `i = 0`: `start = 0`, `2 > 1` (no uphill) -> `i = 1`.
2. `i = 1`: `start = 1`, uphill `1 < 4 < 7` -> `i = 3 (peak)`. Downhill `7 > 3 > 2` -> `i = 5`. `5 > 3` -> `best = max(0, 5 - 1 + 1) = 5`.
3. `i = 5`: `start = 5`, uphill `2 < 5` -> `i = 6 (peak)`. Loop `i + 1 < 7` false, `i == peak` -> `i = 7`.
4. Loop ends. Result: `5` (`[1, 4, 7, 3, 2]`).

---

## I. Edge Cases
- Length `< 3` (`[1, 2]`): returns `0`.
- Strictly increasing (`[1, 2, 3, 4]`): no downhill, returns `0`.
- Strictly decreasing (`[4, 3, 2, 1]`): no uphill, returns `0`.
- Plateau at peak (`[1, 2, 2, 1]`): `i == peak`, skips flat step, returns `0`.
- Back-to-back mountains sharing a valley (`[1, 3, 1, 4, 2]`): `i` stops at index `2` (value `1`), which is reused as `start` for `[1, 4, 2]`.

---

## J. Correctness Explanation
Every valid mountain has a unique peak `p`, a maximal strictly increasing prefix ending at `p` (starting at some valley or plateau `start`), and a maximal strictly decreasing suffix starting at `p` (ending at some valley or plateau `end`).
- Any `start` inside an uphill run cannot start a longer mountain than the beginning of that uphill run.
- After scanning `start -> peak -> end`, the next possible mountain cannot start before `end` (since `arr[end - 1] > arr[end]`). Thus resuming at `end` (or `end + 1` if `end == peak`) never misses any mountain.

---

## K. Additional Learning Information
- **Key Takeaway:** Scanning maximal monotonic runs in one pass avoids $O(n)$ DP arrays (`up[]`, `down[]`) while keeping the code simple.
- **Pattern:** Same-Direction Two Pointers (`P21`).
- **Common Mistakes:**
  - Incrementing `i` unconditionally after a valid mountain (`++i`), which skips the shared valley element and misses the next mountain.
  - Infinite loop when `arr[i] == arr[i + 1]` if `++i` is omitted on plateaus.
- **Interview Tips:** Mention the two-pass DP alternative ($O(n)$ space) and why the single-pass run scanner achieves $O(1)$ space.
- **Related Concepts:** Valid Mountain Array (LC 941), Peak Index in a Mountain Array (LC 852), Longest Turbulent Subarray (LC 978).
