# Insert Delete GetRandom O(1)

## A. Problem Information
- **ID:** X05
- **Title:** Insert Delete GetRandom O(1)
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/insert-delete-getrandom-o1/
- **Topic(s):** Array, Hash Table, Design, Randomized
- **Pattern:** P197 · Design Data Structures
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Choose structures that hit the required complexities (map+array, map+list, heap+map).
- **What You Learn (Hint/Learning):** Swap-with-last delete
- **Complexity:** per problem
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Implement the `RandomizedSet` class supporting three operations in **average $O(1)$ time**:
- `insert(int val)`: Inserts `val` if not present; returns `true` if inserted, `false` otherwise.
- `remove(int val)`: Removes `val` if present; returns `true` if removed, `false` otherwise.
- `getRandom()`: Returns a random element from the current set, with each element having equal probability.

- **Constraints:** $-2^{31} \le \text{val} \le 2^{31} - 1$, at most $2 \times 10^5$ calls, `getRandom` is only called when at least one element is present.
- **Key Observations:**
  - Uniform $O(1)$ random access requires a contiguous dynamic array (`vector<int>`).
  - $O(1)$ membership check and index lookup require a hash map (`unordered_map<int, int>`).
  - Deleting from the middle of a `vector` is $O(n)$, unless we swap the target element with the last element and `pop_back()`.

## D. Intuition
Maintain a `vector<int> vals` for $O(1)$ random indexing and an `unordered_map<int, int> idxOf` mapping each value to its index in `vals`. To remove `val` in $O(1)$ without leaving a hole, overwrite `vals[idx]` with `vals.back()`, update `idxOf[vals.back()] = idx`, pop the back of `vals`, and erase `val` from `idxOf`.

## E. Optimal Approach
1. **State:** `vector<int> vals`, `unordered_map<int, int> idxOf`, and `mt19937 rng`.
2. **`insert(val)`:** If `val` is in `idxOf`, return `false`. Otherwise set `idxOf[val] = vals.size()`, `vals.push_back(val)`, and return `true`.
3. **`remove(val)`:**
   - Look up `it = idxOf.find(val)`. If not found, return `false`.
   - Let `idx = it->second` and `lastVal = vals.back()`.
   - Set `vals[idx] = lastVal` and `idxOf[lastVal] = idx`.
   - `vals.pop_back()` and `idxOf.erase(it)`. Return `true`.
4. **`getRandom()`:** Sample `i` uniformly from `[0, vals.size() - 1]` using `uniform_int_distribution` and return `vals[i]`.

## F. C++ Solution
- Uses `vector<int>` + `unordered_map<int, int>` with swap-with-last deletion and `std::mt19937` for uniform random sampling.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/X05_insert_delete_getrandom_o_1/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(1)$ average for `insert`, `remove`, and `getRandom`.
- **Auxiliary Space Complexity:** $O(n)$ where $n$ is the number of elements currently in the set.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
1. `insert(1)`: `vals = [1]`, `idxOf = {1: 0}`, returns `true`.
2. `remove(2)`: `2` not in `idxOf`, returns `false`.
3. `insert(2)`: `vals = [1, 2]`, `idxOf = {1: 0, 2: 1}`, returns `true`.
4. `getRandom()`: picks index `0` or `1` with probability `1/2` each.
5. `remove(1)`: `idx = 0`, `lastVal = 2`. `vals[0] = 2`, `idxOf[2] = 0`, `vals.pop_back()`, `idxOf.erase(1)` -> `vals = [2]`, `idxOf = {2: 0}`, returns `true`.

## I. Edge Cases
- **Removing the last element (`idx == vals.size() - 1`):** `vals[idx] = lastVal` is a no-op, `idxOf[lastVal] = idx` sets the same index, then `vals.pop_back()` and `idxOf.erase(it)` remove it cleanly. Updating `idxOf[lastVal]` *before* `idxOf.erase(it)` is critical so `val` isn't re-inserted into `idxOf`!
- **Negative values / `INT_MIN` / `INT_MAX`:** Stored as `int` without arithmetic overflow.

## J. Correctness Explanation
The invariant `vals[idxOf[x]] == x` for every `x` in the set is preserved by both `insert` and `remove`. Because `vals` has no gaps and `uniform_int_distribution` samples `[0, vals.size() - 1]` uniformly, every element in the set has probability $1 / |\text{vals}|$ of being returned by `getRandom()`.

## K. Additional Learning Information
- **Key Takeaway:** Whenever order doesn't matter and you need $O(1)$ deletion from a dynamic array, swap with the last element and pop.
- **Pattern:** Design Data Structures (`vector` + `unordered_map` swap-with-last).
- **Common Mistakes:**
  - Erasing `val` from `idxOf` *before* updating `idxOf[lastVal]`, which accidentally re-inserts `val` when `val == lastVal`.
  - Using `rand() % n` (modulo bias and poor randomness on Windows where `RAND_MAX == 32767`).
- **Interview Tips:** Mention the follow-up **Insert Delete GetRandom O(1) - Duplicates allowed** (LC 381), where `idxOf` maps each value to an `unordered_set<int>` of indices.
- **Related Concepts:** LC 381 (Duplicates Allowed), Fisher-Yates Shuffle, `std::mt19937`.
