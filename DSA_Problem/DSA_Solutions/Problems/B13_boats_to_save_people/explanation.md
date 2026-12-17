# B13 · Boats to Save People

## A. Problem Information
- **ID:** B13
- **Title:** Boats to Save People
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/boats-to-save-people/
- **Topic(s):** Array, Two Pointers, Greedy, Sorting
- **Pattern:** P20 · Opposite-Direction Two Pointers (Secondary: P126 · Sorting-Based Greedy)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Pointers at both ends of sorted/symmetric data; move the one that can only improve the answer, and be able to justify why.`
- **Hint / What You Learn:** `Pair heaviest with lightest`
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** You are given an array `people` where `people[i]` is the weight of the `i`-th person, and an infinite number of boats where each boat can carry a maximum weight of `limit` and **at most 2 people** at the same time. Return the minimum number of boats to carry every person.
- **Input / Output:**
  - Input: `vector<int>& people`, `int limit`
  - Output: `int` (minimum boats)
- **Constraints:**
  - `1 <= people.length <= 5 * 10^4`
  - `1 <= people[i] <= limit <= 3 * 10^4`
- **Key Observations:**
  - Each boat holds at most 2 people.
  - Every person has weight $\le$ `limit`, so everyone can always fit alone if needed.
  - If the heaviest remaining person `people[r]` can share a boat with the lightest remaining person `people[l]`, we should pair them; otherwise, `people[r]` cannot share with *anyone* and must ride alone.

---

## D. Intuition
Sort `people` in non-decreasing order and place `l = 0` (lightest) and `r = n - 1` (heaviest).
- If `people[l] + people[r] <= limit`, `people[r]` can ride with `people[l]`. Pairing `people[r]` with `people[l]` rather than some heavier person `people[k]` (`k > l`) is always at least as good, because `people[l]` is the *easiest* to pair with anyone else, so saving `people[k]` for later leaves more flexibility. Thus, we board both (`++l`, `--r`) on 1 boat.
- If `people[l] + people[r] > limit`, `people[r]` is too heavy to pair with even the lightest person, so `people[r]` must take a boat alone (`--r`).

---

## E. Optimal Approach
1. Sort `people` in ascending order.
2. Initialize `l = 0`, `r = people.size() - 1`, `boats = 0`.
3. While `l <= r`:
   - If `people[l] + people[r] <= limit`, increment `l`.
   - Decrement `r` (heaviest person always boards).
   - Increment `boats`.
4. Return `boats`.

---

## F. C++ Solution
Sorts `people` and greedily pairs the heaviest person with the lightest if their combined weight is within `limit`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/B13_boats_to_save_people/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ due to sorting `people` (followed by an $O(n)$ two-pointer pass). *(Note: Excel lists `O(n), O(1)` for the two-pointer pass itself once sorted.)*
- **Auxiliary Space Complexity:** $O(\log n)$ for `std::sort`'s recursion stack ($O(1)$ for the two-pointer loop).
- **Total Space Complexity:** $O(n)$ for the input array.

---

## H. Dry Run
Example: `people = [3, 2, 2, 1]`, `limit = 3`
After sort: `[1, 2, 2, 3]`
1. `l = 0 (1), r = 3 (3)`: `1 + 3 = 4 > 3` -> `3` rides alone (`r = 2`, `boats = 1`).
2. `l = 0 (1), r = 2 (2)`: `1 + 2 = 3 <= 3` -> `1` and `2` share (`l = 1`, `r = 1`, `boats = 2`).
3. `l = 1 (2), r = 1 (2)`: `2 + 2 = 4 > 3` (or `l == r`, same person boards alone) -> `++l` not taken, `--r` (`r = 0`), `boats = 3`.
Loop ends (`l > r`). Result: `3`.

---

## I. Edge Cases
- Single person (`[5]`, `limit = 5`): `l == r`, `5 + 5 > 5` (or even if `<= limit`, `++l, --r` still ends loop cleanly), returns `1`.
- Everyone can pair (`[1, 1, 1, 1]`, `limit = 2`): returns `2`.
- Everyone equals `limit` (`[3, 3, 3]`, `limit = 3`): returns `3`.

---

## J. Correctness Explanation
**Exchange Argument:** Consider the heaviest person `H = people[r]`.
- Case 1: `people[l] + H > limit`. Since `people[l]` is the lightest remaining person, `H` cannot pair with anyone, so `H` must use a boat alone in *every* valid schedule.
- Case 2: `people[l] + H <= limit`. Suppose an optimal schedule pairs `H` with some `people[k]` (`k > l`) and `people[l]` with `people[m]` (or alone). Swapping `people[k]` and `people[l]` puts `(people[l], H)` in one boat (valid since `people[l] + H <= limit`) and `(people[k], people[m])`... wait: `people[k]` might be heavier than `people[l]`! Wait: if `people[k] <= people[m]`? No, `people[k]` was paired with `H >= people[m]`, so `people[k] + people[m] <= people[k] + H <= limit`! Thus both swapped boats are valid and the total boat count does not increase. Hence pairing `(people[l], H)` is always safe.

---

## K. Additional Learning Information
- **Key Takeaway:** When capacity is "at most 2 items per bin," sorting + greedy heaviest-with-lightest two pointers is optimal.
- **Pattern:** Opposite-Direction Two Pointers (`P20`) & Sorting-Based Greedy (`P126`).
- **Common Mistakes:**
  - Using `while (l < r)` instead of `while (l <= r)`, which forgets the middle person when `l == r`.
- **Interview Tips:** Emphasize the 2-person-per-boat constraint—without it (arbitrary number of people per boat), the problem becomes Bin Packing (NP-hard).
- **Related Concepts:** Assign Cookies (LC 455), Two Sum Less Than K (LC 1099).
