# E16 · Longest Duplicate Substring

## A. Problem Information
- **ID:** E16
- **Title:** Longest Duplicate Substring
- **Platform:** LeetCode (Problem 1044)
- **URL:** https://leetcode.com/problems/longest-duplicate-substring/
- **Topic(s):** Strings, Binary Search, Rolling Hash, Suffix Array
- **Pattern:** P54 · Rabin-Karp / Rolling Hash, P43 · Binary Search on Answer
- **Difficulty:** Hard (Level: Advanced)

## B. Original Information from Excel
- **Approach:** Rolling hash of fixed-length windows; ALWAYS verify on a hash match; often paired with binary search on length.
- **Hint / What You Learn:** Rolling hash + binary search
- **Complexity:** `O(n) expected`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a string `s`, consider all duplicated substrings (contiguous substrings of `s` that occur 2 or more times; occurrences may overlap). Return any duplicated substring that has the longest possible length, or `""` if no duplicated substring exists.

- **Constraints:** $2 \le |s| \le 3 \times 10^4$, `s` consists of lowercase English letters.
- **Key Observation:** Feasibility is **monotonic** in length `len`: if a duplicate substring of length `len` exists, then a duplicate substring of length `len - 1` also exists (its prefix). This enables **Binary Search on Answer** over `len` $\in [1, n - 1]$.

## D. Intuition
For a fixed candidate length `len`, we can check whether any substring of length `len` appears at least twice in $O(n)$ expected time using a **Rabin-Karp rolling hash** across all sliding windows of size `len`. To eliminate false positives from hash collisions, we use a **double rolling hash** (two independent 31-bit prime moduli packed into a 64-bit integer) and **verify exact substring equality** on any hash match.

## E. Optimal Approach
1. **Binary Search on Length:** Search `low = 1`, `high = n - 1`. At `mid = low + (high - low) / 2`, call `findDuplicate(mid)`.
   - If a valid start index `idx != -1` is found, record `bestStart = idx`, `bestLen = mid`, and search higher (`low = mid + 1`).
   - Otherwise search lower (`high = mid - 1`).
2. **`findDuplicate(len)` with Double Rolling Hash:**
   - Maintain two independent polynomial hashes `h1` (base `131`, mod `10^9 + 7`) and `h2` (base `137`, mod `10^9 + 9`) over the window of size `len`.
   - Pack `(h1 << 32) | h2` into a `uint64_t` key and store start indices in `unordered_map<uint64_t, vector<int>> seen`.
   - Slide the window one character at a time: subtract the outgoing character multiplied by `base^(len-1) mod M`, multiply by `base`, and add the incoming character.
   - Whenever `curKey` is already in `seen`, verify `s.compare(prevStart, len, s, start, len) == 0` before returning `start`.
3. Return `bestStart == -1 ? "" : s.substr(bestStart, bestLen)`.

**Alternative:** A Suffix Array + Kasai's LCP array solves this deterministically in $O(n \log n)$ worst-case time (or $O(n)$ with SA-IS) by taking the maximum of the LCP array.

## F. C++ Solution
Uses Binary Search on length combined with a Double Rolling Hash (`uint64_t` packed key) and explicit `s.compare(...)` verification on hash matches.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E16_longest_duplicate_substring/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ expected. Binary search performs $O(\log n)$ iterations, and each `findDuplicate(len)` check runs in $O(n)$ expected time.
- **Auxiliary Space Complexity:** $O(n)$ for the `seen` hash map in each check.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
Input: `s = "banana"` ($n = 6$)
- `low = 1, high = 5`, `mid = 3`:
  - Windows of length 3: `"ban"`, `"ana"`, `"nan"`, `"ana"`.
  - `"ana"` at index 3 matches `"ana"` at index 1 -> returns `3`.
  - `bestStart = 3, bestLen = 3`, `low = 4`.
- `mid = 4`: windows `"bana"`, `"anan"`, `"nana"` -> no duplicates -> `high = 3`.
- Loop ends (`low > high`). Returns `s.substr(3, 3) = "ana"`.

## I. Edge Cases
- All distinct characters (`"abcd"`): no duplicate of length $\ge 1$, returns `""`.
- Overlapping duplicates (`"banana"` -> `"ana"`, `"aaaa"` -> `"aaa"`): sliding window naturally allows overlapping occurrences.
- Large `n = 30000` with identical characters: double hash + `s.compare` prevents false positives and avoids $O(n^2)$ hash-collision blowups.

## J. Correctness Explanation
1. **Monotonicity:** Any duplicate substring of length $L > 1$ has a prefix of length $L - 1$ that is also a duplicate substring. Thus binary search finds the exact maximum feasible length.
2. **Exactness:** `findDuplicate(len)` only returns an index `start` after `s.compare(prevStart, len, s, start, len) == 0` confirms two distinct starting positions have identical substrings of length `len`, guaranteeing zero false positives.

## K. Additional Learning Information
- **Key Takeaway:** Pairing Binary Search on Answer with Rolling Hash reduces "longest duplicate substring" to $O(n \log n)$ expected time.
- **Pattern:** P54 · Rabin-Karp / Rolling Hash + P43 · Binary Search on Answer.
- **Common Mistakes:**
  - Using a single 32-bit hash without verifying substrings (birthday paradox causes collisions for $n = 3 \times 10^4$).
  - Negative modulo wraparound in C++ when subtracting `outC * pow` (always add `MOD` before `% MOD`).
- **Interview Tips:** Mention both Rolling Hash + Binary Search ($O(n \log n)$ expected) and Suffix Array + LCP ($O(n \log n)$ deterministic worst-case).
