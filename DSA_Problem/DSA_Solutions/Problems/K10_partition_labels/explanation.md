# K10 · Partition Labels

## A. Problem Information
- **ID:** K10 (Numeric ID: 216)
- **Title:** Partition Labels
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/partition-labels/
- **Topic(s):** Greedy, Two Pointers, String, Hash Table
- **Pattern:** P126 · Sorting-Based Greedy
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Find the sort key that makes the local choice safe; test it against a small counterexample.
- **What You Learn (Hint/Learning):** Last-occurrence extension
- **Complexity:** `O(n log n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given a string `s` of lowercase English letters. We want to partition `s` into as many parts as possible so that each letter appears in at most one part, and concatenating all parts in order yields `s`.
- **Output:** Return a list of integers representing the sizes of these parts.
- **Constraints:**
  - `1 <= s.length <= 500`
  - `s` consists of lowercase English letters (`'a'`–`'z'`).
- **Key Observations:**
  - If a character `c` appears in a partition, the partition *must* extend at least up to `last[c]` (the last occurrence of `c` in `s`).
  - Once we reach an index `i` that equals the maximum `last[c]` of all characters seen so far in the current partition, no character in the current partition appears later in `s`, so we can immediately close the partition!

---

## D. Intuition
Precompute the last index `last[c]` for every character `'a'..'z'`. As we scan `s` from left to right starting a new partition at `start`, we maintain `end`, the furthest `last[s[j]]` among all characters `j` in `[start, i]`. Whenever `i == end`, every character inside `[start, end]` has its final occurrence inside `[start, end]`, so cutting right after `i` is both valid and maximizes the number of partitions.

---

## E. Optimal Approach
1. Compute `last[c]` for each character `c` in `s` using a fixed-size array of length 26.
2. Initialize `start = 0`, `end = 0`, and `result = {}`.
3. For `i` from `0` to `n - 1`:
   - `end = max(end, last[s[i] - 'a'])`.
   - If `i == end`:
     - Append `end - start + 1` to `result`.
     - Set `start = i + 1`.
4. Return `result`.

**Alternatives & Trade-offs:**
- *Merge Intervals:* Treat each character's `[first, last]` as an interval, sort by `first` ($O(26 \log 26)$ or $O(n \log n)$), and merge overlapping intervals. The two-pass `last[]` scan avoids sorting completely and runs in $O(n)$ time.

---

## F. C++ Solution
Uses a 26-element `std::array<int, 26>` for last occurrences and a single greedy pass to determine partition boundaries.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/K10_partition_labels/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — two linear passes over `s` (Excel notes $O(n \log n)$ for the general sorting-based greedy pattern, but precomputing `last[26]` achieves $O(n)$).
- **Auxiliary Space Complexity:** $O(1)$ — fixed-size array of 26 integers (excluding the output vector).
- **Total Space Complexity:** $O(n)$ including input string and output vector.

---

## H. Dry Run
Example: `s = "ababcbacadefegdehijhklij"`
1. Last indices: `'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, ...`
2. `i = 0 ('a')`: `end = max(0, 8) = 8`.
3. `i = 1..7`: `last['b'] = 5 <= 8`, `last['c'] = 7 <= 8`.
4. `i = 8 ('a')`: `i == end (8)` -> push `8 - 0 + 1 = 9`, `start = 9`.
5. `i = 9..15`: `end` expands from `14` (`'d'`) to `15` (`'e'`). At `i = 15`, `i == end` -> push `15 - 9 + 1 = 7`, `start = 16`.
6. `i = 16..23`: `end` reaches `23`, pushes `8`.
7. Output: `[9, 7, 8]`.

---

## I. Edge Cases
- **Single character (`"a"`):** `last['a'] = 0`, `i = 0 == end`, returns `[1]`.
- **All distinct characters (`"abc"`):** Every index `i` has `last[s[i]] == i`, returns `[1, 1, 1]`.
- **All identical characters (`"aaaa"`):** `end = 3` at `i = 0`, returns `[4]`.

---

## J. Correctness Explanation
Any valid partition containing `start` must include `last[s[start]]`, and inductively must include `last[s[j]]` for every `j` inside it. Thus `end` is a *necessary* lower bound for the right endpoint of the partition starting at `start`. The moment `i == end`, `[start, end]` is closed under `last[]` (no character in `[start, end]` appears at `> end`), so `[start, end]` is the *shortest* valid prefix partition. Making each partition as short as possible greedily maximizes the total number of partitions.

---

## K. Additional Learning Information
- **Key Takeaway:** Tracking the farthest required endpoint (`last[s[i]]`) turns interval-merging on character spans into a linear scan.
- **Pattern:** P126 · Sorting-Based Greedy (Interval Extension).
- **Common Mistakes:**
  - Forgetting to update `start = i + 1` after closing a partition.
  - Using `end - start` instead of `end - start + 1` for partition length.
- **Interview Tips:** Mention the connection to Merge Intervals (`[first[c], last[c]]`)—that explains *why* the `end = max(end, last[s[i]])` greedy works.
- **Related Concepts:** Merge Intervals, Jump Game (K05), Partition Array into Disjoint Intervals.
