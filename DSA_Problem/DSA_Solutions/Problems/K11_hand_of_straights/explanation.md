# K11 · Hand of Straights

## A. Problem Information
- **ID:** K11 (Numeric ID: 217)
- **Title:** Hand of Straights
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/hand-of-straights/
- **Topic(s):** Greedy, Array, Hash Table, Sorting
- **Pattern:** P126 · Sorting-Based Greedy (Secondary: P110 · Top K Elements)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Find the sort key that makes the local choice safe; test it against a small counterexample.
- **What You Learn (Hint/Learning):** Smallest-first grouping
- **Complexity:** `O(n log n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Alice has `hand`, an array of integer cards, and wants to rearrange the cards into groups so that each group has size `groupSize` and consists of `groupSize` consecutive integers.
- **Output:** Return `true` if she can rearrange the cards this way, or `false` otherwise.
- **Constraints:**
  - `1 <= hand.length <= 10^4`
  - `0 <= hand[i] <= 10^9`
  - `1 <= groupSize <= hand.length`
- **Key Observations:**
  - If `hand.length % groupSize != 0`, it is immediately impossible.
  - The smallest remaining card `x` has no smaller card `x - 1` to precede it, so `x` **must** be the minimum element of its group `[x, x + 1, ..., x + groupSize - 1]`.

---

## D. Intuition
Because the smallest available card `start` cannot be placed anywhere except at the beginning of a consecutive sequence `[start, start + 1, ..., start + groupSize - 1]`, there is no branching choice at all! If `start` appears `need` times, we are forced to form `need` groups starting at `start`. Thus we just check that `start + 1, ..., start + groupSize - 1` each have frequency at least `need`, subtract `need` from each, and repeat with the next smallest remaining card.

---

## E. Optimal Approach
1. If `hand.size() % groupSize != 0`, return `false`. If `groupSize == 1`, return `true`.
2. Count frequencies of all cards in a sorted `std::map<int, int> counts`.
3. While `counts` is non-empty:
   - Let `start = counts.begin()->first` and `need = counts.begin()->second`.
   - For `k = 0` to `groupSize - 1`:
     - Look up `start + k` in `counts`. If missing or its count `< need`, return `false`.
     - Decrement its count by `need`; if it reaches `0`, erase it from `counts`.
4. Return `true`.

**Alternatives & Trade-offs:**
- *Sort + Min-Heap / Two Pointers:* Sort `hand` ($O(n \log n)$) and greedily match groups, or use `unordered_map` + `start` discovery in $O(n)$ average time (by walking backwards to the start of each consecutive run). `std::map` is simpler, deterministic $O(n \log n)$, and handles `hand[i]` up to $10^9$ cleanly.

---

## F. C++ Solution
Uses `std::map<int, int>` to always access the smallest remaining card in $O(1)$ amortized / $O(\log n)$ per update and batch-decrements `need` groups at once.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/K11_hand_of_straights/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ — building `counts` takes $O(n \log n)$. In the `while` loop, each batch removes `need * groupSize` cards total across `groupSize` map lookups/erasures, so total inner-loop iterations across the entire run is at most $n$, each costing $O(\log n)$.
- **Auxiliary Space Complexity:** $O(n)$ — `std::map` stores at most `n` distinct card values.
- **Total Space Complexity:** $O(n)$.

---

## H. Dry Run
Example: `hand = [1, 2, 3, 6, 2, 3, 4, 7, 8]`, `groupSize = 3`
1. `9 % 3 == 0`. `counts = {1:1, 2:2, 3:2, 4:1, 6:1, 7:1, 8:1}`.
2. `start = 1, need = 1`: subtract `1` from `1, 2, 3` -> `counts = {2:1, 3:1, 4:1, 6:1, 7:1, 8:1}`.
3. `start = 2, need = 1`: subtract `1` from `2, 3, 4` -> `counts = {6:1, 7:1, 8:1}`.
4. `start = 6, need = 1`: subtract `1` from `6, 7, 8` -> `counts = {}`.
5. Loop ends -> return `true`.

---

## I. Edge Cases
- **`hand.size() % groupSize != 0`:** Immediately returns `false`.
- **`groupSize == 1`:** Always returns `true` since every single card is a valid group of size 1.
- **Duplicate cards without enough consecutive partners:** e.g., `[1, 1, 2, 3]`, `groupSize = 2` -> `start = 1, need = 2`, `counts[2] = 1 < 2` -> returns `false`.

---

## J. Correctness Explanation
Let `x` be the smallest remaining card. Any group containing `x` must have `x` as its minimum element (since no card `< x` exists). Hence every copy of `x` must be paired with one copy each of `x + 1, ..., x + groupSize - 1`. Removing these forced groups reduces the problem to an equivalent smaller instance with the exact same feasibility.

---

## K. Additional Learning Information
- **Key Takeaway:** Always start from the **minimum** (or maximum) element when choices are forced at the boundary.
- **Pattern:** P126 · Sorting-Based Greedy.
- **Common Mistakes:**
  - Decrementing by `1` without erasing zero-count keys, or forgetting to check `it->second < need` when batching.
  - Iterating over `counts` while erasing elements incorrectly (here we always look up `start + k` directly).
- **Interview Tips:** Mention both the $O(n \log n)$ `map` solution and the $O(n)$ hash-map run-start trick as a follow-up optimization.
- **Related Concepts:** Divide Array in Sets of K Consecutive Numbers (identical problem, LC 1296), Split Array into Consecutive Subsequences.
