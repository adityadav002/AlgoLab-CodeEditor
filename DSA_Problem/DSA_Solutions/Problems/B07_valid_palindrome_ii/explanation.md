# B07 · Valid Palindrome II

## A. Problem Information
- **ID:** B07
- **Title:** Valid Palindrome II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/valid-palindrome-ii/
- **Topic(s):** Two Pointers, String, Greedy
- **Pattern:** P20 · Opposite-Direction Two Pointers
- **Difficulty:** Easy

---

## B. Original Information from Excel
- **Approach:** `Pointers at both ends of sorted/symmetric data; move the one that can only improve the answer, and be able to justify why.`
- **Hint / What You Learn:** `One-skip branching`
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given a string `s`, return `true` if `s` can become a palindrome after deleting **at most one** character from it, and `false` otherwise.
- **Input / Output:**
  - Input: `string s`
  - Output: `bool`
- **Constraints:**
  - `1 <= s.length <= 10^5`
  - `s` consists of lowercase English letters.
- **Key Observations:**
  - If `s` is already a palindrome, 0 deletions are needed (`true`).
  - As we match characters from the outside inward (`s[l]` vs `s[r]`), as long as `s[l] == s[r]`, there is no reason to delete either character.
  - At the **first** mismatch (`s[l] != s[r]`), one of `s[l]` or `s[r]` **must** be deleted to have any chance of forming a palindrome, because no other deletion outside `[l, r]` can fix `s[l] != s[r]`.

---

## D. Intuition
Using opposite-direction two pointers `l = 0` and `r = n - 1`, we greedily match characters from both ends inward. When we hit the first mismatch `s[l] != s[r]`, we have used up our single allowed deletion: either we skip `s[l]` and check if `s[l+1..r]` is a palindrome, or we skip `s[r]` and check if `s[l..r-1]` is a palindrome. Since no more deletions remain, both checks are strict palindrome verifications.

---

## E. Optimal Approach
1. Initialize `l = 0` and `r = s.size() - 1`.
2. While `l < r`:
   - If `s[l] == s[r]`, advance both pointers: `++l`, `--r`.
   - If `s[l] != s[r]`, return `isPalindromeRange(s, l + 1, r) || isPalindromeRange(s, l, r - 1)`.
3. If the loop finishes without any mismatch, `s` is already a palindrome; return `true`.

**Trade-offs / Alternatives:**
- Checking every possible single-character deletion takes $O(n^2)$ time and would TLE for $n = 10^5$.
- Recursive DP/edit distance is overkill and uses $O(n)$ or $O(n^2)$ space.
- The two-pointer one-skip branching approach achieves optimal $O(n)$ time and $O(1)$ space.

---

## F. C++ Solution
Uses a helper `isPalindromeRange(const string& s, int l, int r)` to avoid duplicating the palindrome-check loop, and checks both skip branches at the first mismatch.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/B07_valid_palindrome_ii/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n = \text{s.length}$. The outer loop inspects each character at most once until the first mismatch, and at most two linear scans of the remaining substring are performed.
- **Auxiliary Space Complexity:** $O(1)$, using only integer index variables.
- **Total Space Complexity:** $O(n)$ including the input string.

---

## H. Dry Run
Example: `s = "abca"`
1. `l = 0 ('a'), r = 3 ('a')`: `s[0] == s[3]` -> `l = 1, r = 2`.
2. `l = 1 ('b'), r = 2 ('c')`: mismatch!
   - Branch 1: `isPalindromeRange("abca", 2, 2)` -> `l == r` -> returns `true` (skipping `'b'` leaves `"aca"`).
3. Returns `true`.

Example: `s = "abc"`
1. `l = 0 ('a'), r = 2 ('c')`: mismatch!
   - Branch 1: `isPalindromeRange("abc", 1, 2)` (`"bc"`): `'b' != 'c'` -> `false`.
   - Branch 2: `isPalindromeRange("abc", 0, 1)` (`"ab"`): `'a' != 'b'` -> `false`.
2. Returns `false`.

---

## I. Edge Cases
- Single-character string (`"a"`): loop doesn't run, returns `true`.
- Already a palindrome (`"racecar"`, `"abba"`): no mismatch, returns `true`.
- Mismatch at the outermost characters (`"xabax"` vs `"xaba"`): handled identically on the first iteration.
- Two-character string (`"ab"`): mismatch at `l=0, r=1`; skipping `l` leaves `"b"` (palindrome), returns `true`.

---

## J. Correctness Explanation
**Invariant:** Before any mismatch, `s[0..l-1]` is the exact reverse of `s[r+1..n-1]`.
- Suppose `s` can become a palindrome with at most one deletion, and `l < r` is the smallest `l` (first mismatch from the outside) where `s[l] != s[r]`.
- Deleting any character outside `[l, r]` leaves `s[l]` and `s[r]` at symmetric positions, so they would still mismatch.
- Deleting any character strictly inside `(l, r)` also leaves `s[l]` and `s[r]` at symmetric positions, still mismatching.
- Therefore, the single deletion **must** be either `s[l]` or `s[r]`. Once one is deleted, no deletions remain, so the remaining inner substring (`s[l+1..r]` or `s[l..r-1]`) must be a strict palindrome.

---

## K. Additional Learning Information
- **Key Takeaway:** Greedy two-pointer matching works until the first conflict; at a conflict with a budget of 1 skip, branch on both choices.
- **Pattern:** Opposite-Direction Two Pointers (`P20`).
- **Common Mistakes:**
  - Greedily skipping `l` if `s[l+1] == s[r]` without also trying `r-1` (fails on cases like `"cupuufxoohdfpgjdmysgvhmvffcnqxjjxqncffvmhvgsymdjgpfdhooxfuupucu"` where both `s[l+1] == s[r]` and `s[l] == s[r-1]` hold locally).
  - Using `s.substr(...)` which allocates $O(n)$ extra memory instead of passing indices.
- **Interview Tips:** Mention why checking only `s[l+1] == s[r]` is insufficient and why branching on both `l+1..r` and `l..r-1` is required.
- **Related Concepts:** Valid Palindrome (LC 125), Valid Palindrome III (LC 1216, up to $k$ deletions via DP).
