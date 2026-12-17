# C09 · Fruit Into Baskets

## A. Problem Information
- **ID:** C09
- **Title:** Fruit Into Baskets
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/fruit-into-baskets/
- **Topic(s):** Sliding Window, Hash Table, Array
- **Pattern:** P31 · Variable Window (Longest Valid)
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `Expand right; shrink left while invalid. Needs monotonic validity (shrinking never breaks a valid window).`
- **What You Learn (Hint / Learning):** `At most 2 distinct`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are visiting a farm that has a single row of fruit trees arranged from left to right. The trees are represented by an integer array `fruits` where `fruits[i]` is the **type** of fruit the `i`-th tree produces.

You want to collect as much fruit as possible. However, the owner has some strict rules:
1. You only have **two baskets**, and each basket can only hold a **single type** of fruit. There is no limit on the amount of fruit each basket can hold.
2. Starting from any tree of your choice, you must pick **exactly one fruit from every tree** (including the start tree) while moving to the right. The picked fruits must fit in one of your baskets.
3. Once you reach a tree with fruit that cannot fit in your baskets, you must stop.

**Input:** `vector<int>& fruits` (`1 <= fruits.length <= 10^5`, `0 <= fruits[i] < fruits.length`).
**Output:** An integer representing the maximum number of fruits you can pick.

**Key Observations:**
- Picking from consecutive trees starting at some index and stopping when a 3rd distinct fruit type appears is equivalent to finding the **longest contiguous subarray with at most 2 distinct elements**.

---

## D. Intuition
Because we want the longest contiguous subarray satisfying a monotonic condition ("at most 2 distinct fruit types"), a variable-size sliding window is ideal.
- Expanding the window to the right can only increase or maintain the number of distinct types.
- Shrinking the window from the left can only decrease or maintain the number of distinct types.
- Thus, whenever the window becomes invalid (`distinct types > 2`), we shrink from the left until it becomes valid again (`distinct types <= 2`), and update our maximum length at each valid step.

---

## E. Optimal Approach
1. Maintain a hash map `counts` mapping each fruit type currently in the window `[left, right]` to its frequency.
2. Iterate `right` from `0` to `n - 1`:
   - Increment `counts[fruits[right]]`.
   - While `counts.size() > 2`:
     - Decrement `counts[fruits[left]]`.
     - If its count drops to `0`, erase `fruits[left]` from `counts` so `counts.size()` accurately reflects the number of distinct types.
     - Increment `left`.
   - Update `maxFruits = max(maxFruits, right - left + 1)`.
3. Return `maxFruits`.

**Alternatives & Trade-offs:**
- A `vector<int> counts(n, 0)` with a `distinct` counter avoids hash map overhead since `0 <= fruits[i] < n`, giving guaranteed $O(1)$ worst-case per operation, at the cost of $O(n)$ space instead of $O(1)$ space. The `unordered_map` holds at most 3 keys at any moment, so it uses $O(1)$ auxiliary space.

---

## F. C++ Solution
The implementation uses an `unordered_map<int, int>` of size at most 3 to track fruit frequencies in the sliding window `[left, right]` in a single pass.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/C09_fruit_into_baskets/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is `fruits.size()`. Both `left` and `right` pointers move monotonically from `0` to `n`, so each element is added and removed at most once.
- **Auxiliary Space Complexity:** $O(1)$, because `counts` never contains more than 3 distinct keys at any point.
- **Total Space Complexity:** $O(n)$ including the input array `fruits`.

---

## H. Dry Run
Input: `fruits = [1, 2, 3, 2, 2]`

| `right` | `fruits[right]` | `counts` after add | While `counts.size() > 2` | `left` | Window `[left..right]` | `maxFruits` |
|---|---|---|---|---|---|---|
| 0 | 1 | `{1:1}` | - | 0 | `[1]` | 1 |
| 1 | 2 | `{1:1, 2:1}` | - | 0 | `[1, 2]` | 2 |
| 2 | 3 | `{1:1, 2:1, 3:1}` | erase `1`, `left=1` | 1 | `[2, 3]` | 2 |
| 3 | 2 | `{2:2, 3:1}` | - | 1 | `[2, 3, 2]` | 3 |
| 4 | 2 | `{2:3, 3:1}` | - | 1 | `[2, 3, 2, 2]` | 4 |

Output: `4`.

---

## I. Edge Cases
- **Single element (`n = 1`):** Returns `1`.
- **All elements identical (`[5, 5, 5]`):** `counts.size()` stays `1`, returns `n`.
- **At most 2 distinct elements overall:** Never shrinks, returns `n`.
- **Alternating 3+ distinct elements (`[1, 2, 3, 4]`):** Window shrinks at each step, returns `2`.

---

## J. Correctness Explanation
**Invariant:** At the end of each iteration of the outer loop for `right`, `left` is the smallest index $\ge 0$ such that the subarray `fruits[left..right]` contains at most 2 distinct fruit types.
- Because validity ("at most 2 distinct types") is **hereditary / monotonic** (any subsegment of a valid window is also valid), `left` never needs to move backward when `right` advances.
- Therefore, checking the longest valid window ending at every `right` from `0` to `n - 1` guarantees we find the global maximum length.

---

## K. Additional Learning Information
- **Key Takeaway:** "Longest subarray with at most $K$ distinct elements" is a classic variable-size sliding window problem where $K = 2$.
- **Pattern:** P31 · Variable Window (Longest Valid).
- **Common Mistakes:**
  - Forgetting to `erase` a key when its frequency reaches `0`, causing `counts.size()` to stay $> 2$.
  - Using `if` instead of `while` when shrinking, which can leave $> 2$ distinct types in the window.
- **Interview Tips:** Mention that `counts` has at most 3 entries at any time, making auxiliary space $O(1)$ rather than $O(n)$.
- **Related Concepts:** Longest Substring with At Most K Distinct Characters (LC 340), Subarrays with K Different Integers (LC 992).
