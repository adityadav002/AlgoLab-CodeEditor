# C05 · Longest Repeating Character Replacement

## A. Problem Information
- **ID:** C05
- **Title:** Longest Repeating Character Replacement
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/longest-repeating-character-replacement/
- **Topic(s):** Strings, Sliding Window, Frequency Counting
- **Pattern:** P31 · Variable Window (Longest Valid)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Expand right; shrink left while invalid. Needs monotonic validity (shrinking never breaks a valid window).
- **What You Learn (Hint / Learning):** Validity = len - maxfreq <= k
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given a string `s` consisting of uppercase English letters and an integer `k`, you can choose any character of the string and change it to any other uppercase English character at most `k` times. Return the length of the longest substring containing the same letter you can get after performing at most `k` operations.
- **Input / Output:**
  - Input: `string s`, `int k`
  - Output: `int` (maximum length)
- **Constraints:**
  - $1 \le \text{s.length} \le 10^5$
  - `s` consists of only uppercase English letters.
  - $0 \le k \le \text{s.length}$
- **Key Observations:**
  1. For any window of length `len`, the minimum number of replacements needed to make all characters identical is `len - maxFreq`, where `maxFreq` is the frequency of the most common character in the window.
  2. Therefore, a window is valid iff `len - maxFreq <= k`.

## D. Intuition
We want the largest window where `windowLen - maxFreq <= k`. As we expand `right`, we update the character count and `maxFreq`. When `windowLen - maxFreq > k`, we shrink from `left`.
A subtle and powerful optimization: we **do not** need to recompute `maxFreq` when shrinking `left`! Even if `maxFreq` becomes a slight overestimate for a shrunk window, we only care about finding a *longer* valid window than `best`, which requires `maxFreq` to strictly *increase* anyway.

## E. Optimal Approach
1. Initialize `freq[26] = {0}`, `left = 0`, `maxFreq = 0`, `best = 0`.
2. For `right = 0` to `n - 1`:
   - Increment `freq[s[right] - 'A']`.
   - Update `maxFreq = max(maxFreq, freq[s[right] - 'A'])`.
   - While `(right - left + 1) - maxFreq > k`:
     - Decrement `freq[s[left] - 'A']` and increment `left`.
   - Update `best = max(best, right - left + 1)`.
3. Return `best`.

**Alternatives & Trade-offs:**
- Recomputing `maxFreq` over all 26 letters on every shrink: $O(26n) = O(n)$ time, slightly slower in practice and unnecessary for correctness.

## F. C++ Solution
The solution tracks character frequencies in a 26-element array and maintains a running `maxFreq` without rescanning the alphabet during window shrinking.

See [solution.cpp](solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — `right` and `left` each advance at most `n` times, with $O(1)$ work per step.
- **Auxiliary Space Complexity:** $O(1)$ — fixed 26-element frequency array.
- **Total Space Complexity:** $O(n)$ — for the input string `s`.

## H. Dry Run
Suppose `s = "AABABBA"`, `k = 1`.
- `r = 0 ('A')`: `freq[A]=1`, `maxFreq=1`, `len=1`, `1-1<=1`, `best=1`.
- `r = 1 ('A')`: `freq[A]=2`, `maxFreq=2`, `len=2`, `2-2<=1`, `best=2`.
- `r = 2 ('B')`: `freq[B]=1`, `maxFreq=2`, `len=3`, `3-2<=1`, `best=3`.
- `r = 3 ('A')`: `freq[A]=3`, `maxFreq=3`, `len=4`, `4-3<=1`, `best=4`.
- `r = 4 ('B')`: `freq[B]=2`, `maxFreq=3`, `len=5`, `5-3=2>1` -> shrink `l=0 ('A')`: `freq[A]=2`, `l=1`, `len=4`, `best=4`.
- `r = 5 ('B')`: `freq[B]=3`, `maxFreq=3`, `len=5`, `5-3=2>1` -> shrink `l=1 ('A')`: `freq[A]=1`, `l=2`, `len=4`, `best=4`.
- `r = 6 ('A')`: `freq[A]=2`, `maxFreq=3`, `len=5`, `5-3=2>1` -> shrink `l=2 ('B')`: `freq[B]=2`, `l=3`, `len=4`, `best=4`.
Return `4`.

## I. Edge Cases
- **`k = 0`:** Reduces to finding the longest contiguous run of identical characters.
- **`k >= n - 1`:** Entire string can be made identical, returns `n`.
- **Single character (`n = 1`):** Returns `1`.

## J. Correctness Explanation
Why is not decrementing `maxFreq` still exact?
Suppose the true maximum frequency in the current window is `trueMax <= maxFreq`. A window of length `L` is truly valid iff `L <= trueMax + k`. Because `maxFreq` only ever increases when some window actually had a character with frequency `maxFreq`, a previously seen valid window already achieved length at least `maxFreq + k` (or up to `n`). Thus, `best` can only be exceeded when `L > best`, which forces `trueMax` itself to reach a new all-time high `> old maxFreq`. Therefore, `best` never records an invalid length!

## K. Additional Learning Information
- **Key Takeaway:** For "longest valid window" problems, you don't need to decrease `maxFreq` when shrinking because `best` only improves when `maxFreq` reaches a new maximum.
- **Pattern:** P31 · Variable Window (Longest Valid).
- **Common Mistakes:**
  - Trying to track *which* character is the majority character instead of just `maxFreq`.
  - Resetting `left` instead of sliding it incrementally.
- **Interview Tips:** Be prepared to explain why `maxFreq` doesn't need to be recomputed on shrink—interviewers love this insight!
- **Related Concepts:** Max Consecutive Ones III (LC 1004), Longest Substring with At Most K Distinct Characters (LC 340).
