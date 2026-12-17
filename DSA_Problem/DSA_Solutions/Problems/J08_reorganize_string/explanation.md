# A. Problem Information
- **Problem ID:** J08
- **Title:** Reorganize String
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/reorganize-string/
- **Topic(s):** J Heap Priority Queue, Greedy, String, Hash Table
- **Pattern:** P115 · Heap-Based Greedy (Secondary: P116 · Frequency-Based Heap)
- **Difficulty:** Medium

---

# B. Original Information from Excel
- **Approach:** Always take the best available option via a heap (most frequent, max profit...).
- **What You Learn:** Greedy most-frequent
- **Complexity:** O(n log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

# C. Problem Understanding
Given a string `s`, rearrange the characters of `s` so that any two adjacent characters are **not the same**.
Return any possible rearrangement of `s`, or return `""` if not possible.

**Constraints:**
- `1 <= s.length <= 500`
- `s` consists of lowercase English letters.

**Key Observations:**
1. If any character appears more than `(n + 1) / 2` times (where `n = s.length()`), it is impossible to separate all occurrences of that character by at least one other character.
2. Conversely, if every character has frequency `<= (n + 1) / 2`, a valid arrangement always exists.

---

# D. Intuition
To avoid running out of separator characters, we should greedily place the **currently most frequent available character** that is different from the character we just placed.
A max-heap of `(remaining_count, char)` lets us always pick the most frequent character. By holding out the previously placed character `prev` for one step before pushing it back into the heap, we guarantee that no two identical characters are ever placed adjacent to each other.

---

# E. Optimal Approach
1. Count the frequency of each of the 26 lowercase letters.
2. If any `freq[i] > (n + 1) / 2`, immediately return `""`.
3. Push `(freq[i], 'a' + i)` for all `freq[i] > 0` into `maxHeap`.
4. Initialize `prev = {0, '\0'}` and `result = ""`.
5. While `maxHeap` is not empty:
   - Pop `(count, ch)` from `maxHeap`.
   - Append `ch` to `result` and decrement `count`.
   - If `prev.first > 0`, push `prev` back into `maxHeap`.
   - Set `prev = {count, ch}`.
6. Return `result` if `result.size() == s.size()`, else `""`.

**Alternative (`O(n)` Even/Odd Placement):**
Find the most frequent character and place it at even indices `0, 2, 4, ...`, then place all remaining characters in even indices until exhausted, then odd indices `1, 3, 5, ...`. This runs in `O(n)` without a heap, though the heap approach also runs in `O(n log A) = O(n)` for alphabet size `A = 26` and generalizes to arbitrary cooldown `k` (like LC 358).

---

# F. C++ Solution
Uses a max-heap of `(count, char)` with a 1-step `prev` holdout.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/J08_reorganize_string/solution.cpp).

---

# G. Complexity Analysis
- **Time Complexity:** `O(n log A)` where `n = s.length()` and `A = 26` (alphabet size), which is `O(n)`.
- **Auxiliary Space Complexity:** `O(A) = O(1)` for the frequency array and max-heap of at most 26 entries (excluding output `result` of size `n`).
- **Total Space Complexity:** `O(n)`.

---

# H. Dry Run
`s = "aab"` (`n = 3`, `(3 + 1) / 2 = 2`)
1. `freq`: `'a': 2`, `'b': 1`. `maxHeap = [(2, 'a'), (1, 'b')]`, `prev = (0, '\0')`.
2. Step 1: Pop `(2, 'a')` → `result = "a"`, `prev = (1, 'a')`.
3. Step 2: Pop `(1, 'b')` → `result = "ab"`, push `prev (1, 'a')` → `maxHeap = [(1, 'a')]`, `prev = (0, 'b')`.
4. Step 3: Pop `(1, 'a')` → `result = "aba"`, `prev.first == 0`, `prev = (0, 'a')`.
5. Loop ends, `result.size() == 3`, return `"aba"`.

---

# I. Edge Cases
- **Single character (`s = "a"`):** `(1 + 1) / 2 = 1`, returns `"a"`.
- **Impossible (`s = "aaab"`):** `'a'` has frequency `3 > (4 + 1) / 2 = 2`, returns `""`.
- **Exact boundary (`s = "aaabb"`):** `'a'` has frequency `3 == (5 + 1) / 2`, returns `"ababa"`.

---

# J. Correctness Explanation
By holding out `prev` for one iteration, the character just appended to `result` is absent from `maxHeap` during the very next step, so two identical characters can never be adjacent.
Furthermore, if `max_freq <= (n + 1) / 2` initially, at each step we decrease the highest remaining frequency (or the second highest if the highest is in `prev`), maintaining the invariant that no remaining character can ever exceed `ceil(remaining_length / 2)` until all characters are placed.

---

# K. Additional Learning Information
- **Key Takeaway:** Holding out `prev` for 1 step (or a cooldown queue of size `k` in general) is the standard heap-greedy pattern for non-adjacent/cooldown scheduling.
- **Pattern:** Heap-Based Greedy (`P115`), Frequency-Based Heap (`P116`).
- **Common Mistakes:**
  - Pushing `(count - 1, ch)` back into `maxHeap` before popping the next character (which would allow picking the same character twice in a row).
  - Forgetting to check `result.size() == s.size()` if not doing the early `(n + 1) / 2` check.
- **Interview Tips:** Mention both the `O(n log A)` max-heap approach (extensible to distance `k`) and the `O(n)` even/odd index placement.
- **Related Concepts:** Task Scheduler (LC 621), Rearrange String k Distance Apart (LC 358), Distant Barcodes (LC 1054).
