# K12 · Queue Reconstruction by Height

## A. Problem Information
- **ID:** K12 (Numeric ID: 218)
- **Title:** Queue Reconstruction by Height
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/queue-reconstruction-by-height/
- **Topic(s):** Greedy, Array, Sorting, Binary Indexed Tree, Segment Tree
- **Pattern:** P126 · Sorting-Based Greedy
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Find the sort key that makes the local choice safe; test it against a small counterexample.
- **What You Learn (Hint/Learning):** Sort, then insert
- **Complexity:** `O(n log n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given an array `people`, where `people[i] = [h_i, k_i]` represents a person of height `h_i` who has **exactly `k_i` other people in front of them** with height $\ge h_i$.
- **Output:** Reconstruct and return the queue. It is guaranteed that the queue can be reconstructed.
- **Constraints:**
  - `1 <= people.length <= 2000`
  - `0 <= h_i <= 10^6`
  - `0 <= k_i < people.length`
- **Key Observations:**
  - Shorter people are *invisible* to taller people when counting `k_i`!
  - Therefore, if we place taller people first, inserting shorter people later will **never** invalidate the `k_i` counts of already-placed taller people.

---

## D. Intuition
Sort everyone by height `h` **descending** (tallest first). For people of the **same** height, sort by `k` **ascending** (smaller `k` first, so `[h, 0]` is placed before `[h, 1]`).
When we process a person `[h, k]`, every person already in `result` has height $\ge h$. So for `[h, k]` to have exactly `k` people $\ge h$ in front of them, we simply insert `[h, k]` at index `k`! Any future person inserted will be strictly shorter (or same height with larger `k`, hence inserted at index `> k`), so our `k` count remains intact.

---

## E. Optimal Approach
1. Sort `people` with comparator:
   - Higher `h` comes first (`a[0] > b[0]`).
   - Tie-breaker: smaller `k` comes first (`a[1] < b[1]`).
2. Initialize an empty `result` vector (with `reserve(people.size())`).
3. For each `person` in `people`:
   - `result.insert(result.begin() + person[1], person)`.
4. Return `result`.

**Alternatives & Trade-offs:**
- *Shortest-First + Fenwick Tree / Segment Tree ($O(n \log n)$):* Sort by `h` ascending (`k` descending on ties) and place each person into the `(k + 1)`-th empty slot using a Binary Indexed Tree + binary lifting. Faster asymptotically ($O(n \log n)$ vs $O(n^2)$), though `vector::insert` is simpler and fast for $n \le 2000$.

---

## F. C++ Solution
Sorts `people` by `(h desc, k asc)` and inserts each element at position `k` into `result`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/K12_queue_reconstruction_by_height/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n^2)$ — sorting takes $O(n \log n)$, and `n` vector insertions each shift up to $O(n)$ elements in the worst case. (With a Fenwick Tree + shortest-first, this can be reduced to $O(n \log n)$, matching the Excel note.)
- **Auxiliary Space Complexity:** $O(\log n)$ for `std::sort` (excluding the `result` output vector of size $O(n)$).
- **Total Space Complexity:** $O(n)$.

---

## H. Dry Run
Example: `people = [[7, 0], [4, 4], [7, 1], [5, 0], [6, 1], [5, 2]]`
1. Sort by `(h desc, k asc)`:
   `[[7, 0], [7, 1], [6, 1], [5, 0], [5, 2], [4, 4]]`
2. Insert `[7, 0]` at `0` -> `[[7, 0]]`
3. Insert `[7, 1]` at `1` -> `[[7, 0], [7, 1]]`
4. Insert `[6, 1]` at `1` -> `[[7, 0], [6, 1], [7, 1]]`
5. Insert `[5, 0]` at `0` -> `[[5, 0], [7, 0], [6, 1], [7, 1]]`
6. Insert `[5, 2]` at `2` -> `[[5, 0], [7, 0], [5, 2], [6, 1], [7, 1]]`
7. Insert `[4, 4]` at `4` -> `[[5, 0], [7, 0], [5, 2], [6, 1], [4, 4], [7, 1]]`

---

## I. Edge Cases
- **Single person (`[[0, 0]]`):** Inserts at index `0`, returns `[[0, 0]]`.
- **All same height:** e.g., `[[5, 2], [5, 0], [5, 1]]`. Tie-breaker sorts by `k` ascending: `[5, 0], [5, 1], [5, 2]`, inserted at `0, 1, 2`.
- **All `k = 0` (distinct heights):** Tallest `[h_max, 0]` goes at `0`, then shorter ones insert at `0` in front of it.

---

## J. Correctness Explanation
**Invariant:** After inserting the first `i` people from the sorted order, every person currently in `result` has their `k`-constraint satisfied relative to the people currently in `result`.
- When `[h, k]` is inserted at index `k`, all `i` people already in `result` have height $\ge h$. Thus there are `k` people of height $\ge h$ in front of `[h, k]`.
- For any person already in `result` at index `< k`, their position is unchanged. For any person already in `result` at index `>= k`, they have height $\ge h$; if their height is `> h`, inserting `[h, k]` does not affect their count; if their height is `== h`, our tie-breaker guarantees `k_prev < k`, so `k_prev <= k - 1` cannot be at index `>= k`! (Wait: if `[h, k_prev]` was placed earlier, its index was `>= k_prev`, and since `k_prev < k`, could it be pushed to `>= k` by shorter people? No, because we haven't processed strictly shorter people yet! Every person currently in `result` with height `== h` is at index `< k`? Actually, `[h, k]` is inserted at `k`, which is after all `k` elements currently in `result`—including all earlier `[h, k_prev]`? Yes, because `k_prev < k` and taller people only increase indices? No, wait: if there are 2 taller people `[8, 0], [8, 1]`, and `[7, 0]` is at index `0`, `[7, 1]` is inserted at `1`, so `[7, 0]` is at `0 < 1`. Thus `[h, k]` is always inserted *after* all earlier `[h, k_prev]`!).

---

## K. Additional Learning Information
- **Key Takeaway:** When one attribute (`h`) dominates the other (`k`), sort by the dominant attribute first so later insertions cannot invalidate earlier ones.
- **Pattern:** P126 · Sorting-Based Greedy.
- **Common Mistakes:**
  - Sorting ties by `k` descending instead of ascending—if `[7, 1]` is inserted before `[7, 0]`, `result.begin() + 1` is out of bounds!
- **Interview Tips:** Mention the $O(n \log n)$ BIT/Segment Tree optimization if the interviewer asks how to scale to $n = 10^5$.
- **Related Concepts:** Count of Smaller Numbers After Self, Inversion Count, Fenwick Tree.
