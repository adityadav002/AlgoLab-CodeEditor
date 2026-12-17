# C04 · Longest Substring Without Repeating Characters

## A. Problem Information
- **ID:** C04
- **Title:** Longest Substring Without Repeating Characters
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/longest-substring-without-repeating-characters/
- **Topic(s):** Strings, Sliding Window, Hash Map
- **Pattern:** P31 · Variable Window (Longest Valid) (Secondary: P01 · Hash Map / Set)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Expand right; shrink left while invalid. Needs monotonic validity (shrinking never breaks a valid window).
- **What You Learn (Hint / Learning):** Shrink on invalid
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given a string `s`, find the length of the longest substring without repeating characters.
- **Input / Output:**
  - Input: `string s`
  - Output: `int` (maximum length)
- **Constraints:**
  - $0 \le \text{s.length} \le 5 \times 10^4$
  - `s` consists of English letters, digits, symbols, and spaces.
- **Key Observations:**
  1. Validity (all characters unique) is monotonic under shrinking: removing characters from the left of a valid window keeps it valid.
  2. If `s[right]` was previously seen at index `idx >= left`, we don't need to increment `left` one step at a time—we can jump `left` directly to `idx + 1`.

## D. Intuition
Maintain a window `[left, right]` containing only unique characters. As `right` expands to include `s[right]`, if `s[right]` already exists inside `[left, right - 1]` (i.e., `lastSeen[s[right]] >= left`), any substring ending at `right` and starting at or before `lastSeen[s[right]]` would contain a duplicate. Jumping `left` to `lastSeen[s[right]] + 1` restores uniqueness in $O(1)$ time.

## E. Optimal Approach
1. Create a 256-entry array `lastSeen` initialized to `-1` (supporting all ASCII characters).
2. Initialize `left = 0`, `best = 0`.
3. For `right = 0` to `n - 1`:
   - Let `c = static_cast<unsigned char>(s[right])`.
   - If `lastSeen[c] >= left`, set `left = lastSeen[c] + 1`.
   - Update `lastSeen[c] = right`.
   - Update `best = max(best, right - left + 1)`.
4. Return `best`.

**Alternatives & Trade-offs:**
- Using an `unordered_set` / frequency array and shrinking `left` with a `while` loop until the duplicate is removed: also $O(n)$ time (at most $2n$ pointer moves), $O(|\Sigma|)$ space. Recording `lastSeen` avoids the inner loop and makes at most $n$ steps.

## F. C++ Solution
The solution uses a fixed 256-entry `lastSeen` array to jump the left pointer past duplicates in $O(1)$ per character.

See [solution.cpp](solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — single pass over `s`, $O(1)$ work per character.
- **Auxiliary Space Complexity:** $O(1)$ (or $O(|\Sigma|)$ where $|\Sigma| = 256$ is the fixed ASCII alphabet size).
- **Total Space Complexity:** $O(n)$ — for the input string `s`.

## H. Dry Run
Suppose `s = "abcabcbb"`.
- `r = 0 ('a')`: `lastSeen['a'] = -1 < 0` -> `lastSeen['a'] = 0`, `best = 1` (`"a"`).
- `r = 1 ('b')`: `lastSeen['b'] = 1`, `best = 2` (`"ab"`).
- `r = 2 ('c')`: `lastSeen['c'] = 2`, `best = 3` (`"abc"`).
- `r = 3 ('a')`: `lastSeen['a'] = 0 >= left(0)` -> `left = 1`, `lastSeen['a'] = 3`, `best = max(3, 3) = 3` (`"bca"`).
- `r = 4 ('b')`: `lastSeen['b'] = 1 >= left(1)` -> `left = 2`, `lastSeen['b'] = 4`, `best = 3` (`"cab"`).
- `r = 5 ('c')`: `lastSeen['c'] = 2 >= left(2)` -> `left = 3`, `lastSeen['c'] = 5`, `best = 3` (`"abc"`).
- `r = 6 ('b')`: `lastSeen['b'] = 4 >= left(3)` -> `left = 5`, `lastSeen['b'] = 6`, `best = 3` (`"cb"`).
- `r = 7 ('b')`: `lastSeen['b'] = 6 >= left(5)` -> `left = 7`, `lastSeen['b'] = 7`, `best = 3` (`"b"`).
Return `3`.

## I. Edge Cases
- **Empty string (`""`):** Loop doesn't run, returns `0`.
- **All identical characters (`"bbbb"`):** `left` advances to `right` each time, returns `1`.
- **All unique characters (`"abcdef"`):** `left` stays `0`, returns `n`.
- **Spaces and symbols (`"a b!a"`):** Casting to `unsigned char` safely indexes `lastSeen[0..255]`.

## J. Correctness Explanation
**Invariant:** At the end of iteration `right`, `left` is the smallest index $\ge 0$ such that `s[left..right]` has all distinct characters.
- Why `left` never needs to move backward: if `lastSeen[c] < left`, `c` does not appear in `s[left..right-1]`, so adding `c` preserves uniqueness.
- Why `left = lastSeen[c] + 1` is minimal: any start index $\le \text{lastSeen}[c]$ would include both `s[lastSeen[c]]` and `s[right]`, violating uniqueness; and since `s[left_old .. right - 1]` was unique, `s[lastSeen[c] + 1 .. right]` is guaranteed unique.

## K. Additional Learning Information
- **Key Takeaway:** Storing `lastSeen[char]` turns the `while` shrink loop into an $O(1)$ jump for uniqueness windows.
- **Pattern:** P31 · Variable Window (Longest Valid).
- **Common Mistakes:**
  - Forgetting `if (lastSeen[c] >= left)` and unconditionally setting `left = lastSeen[c] + 1`, which can move `left` *backward*!
  - Indexing a 26-element array when `s` can contain spaces, digits, and symbols.
- **Interview Tips:** Mention both the `while`-loop set/freq approach and the `lastSeen` jump optimization.
- **Related Concepts:** Longest Substring with At Most Two Distinct Characters (LC 159), Longest Substring with At Most K Distinct Characters (LC 340).
