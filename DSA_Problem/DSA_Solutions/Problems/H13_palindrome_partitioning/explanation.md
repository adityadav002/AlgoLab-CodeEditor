# H13 · Palindrome Partitioning

## A. Problem Information
- **ID:** H13 (Numeric ID: 158)
- **Title:** Palindrome Partitioning
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/palindrome-partitioning/
- **Topic(s):** Recursion, Backtracking, Dynamic Programming, String
- **Pattern:** P84 · Choose-Explore-Unchoose (Secondary: P161 · DP on Strings)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Template: append, recurse, pop. Prune invalid partial states early.
- **What You Learn (Hint / Learning):** Partition + check
- **Complexity:** exponential
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given a string `s`, partition `s` such that every substring of the partition is a **palindrome**. Return all possible palindrome partitioning of `s`.

- **Input:** `string s` (`1 <= s.length <= 16`, lowercase English letters).
- **Output:** `vector<vector<string>>` containing all valid palindrome partitions.
- **Key Observations:**
  - A string of length $n$ has $n - 1$ potential cut points, giving up to $2^{n-1}$ partitions.
  - A prefix `s[start..end]` is only worth recursing on if it is a palindrome.
  - Precomputing `isPal[i][j]` in $O(n^2)$ via DP turns every palindrome check during backtracking into $O(1)$.

---

## D. Intuition
At index `start`, we try every possible ending index `end` from `start` to `n - 1`. If `s[start..end]` is a palindrome, we append that substring to `current`, recurse from `end + 1`, and pop it afterward. If `s[start..end]` is not a palindrome, we prune that branch immediately. Precomputing `isPal[i][j]` avoids repeatedly scanning substrings for palindromicity.

---

## E. Optimal Approach
1. **DP Precomputation:** Build a 2D boolean table `isPal[n][n]` where `isPal[i][j]` is true iff `s[i..j]` is a palindrome:
   - Iterate `i` from `n - 1` down to `0`, and `j` from `i` to `n - 1`.
   - `isPal[i][j] = (s[i] == s[j]) && (j - i <= 2 || isPal[i + 1][j - 1])`.
2. **Backtracking:** Define `backtrack(start, s, isPal, current, result)`:
   - If `start == s.size()`, push `current` to `result` and return.
   - For `end` from `start` to `n - 1`:
     - If `isPal[start][end]`, push `s.substr(start, end - start + 1)`, recurse on `end + 1`, and pop.
3. Return `result`.

---

## F. C++ Solution
Combines $O(n^2)$ palindrome DP precomputation with choose-explore-unchoose backtracking.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H13_palindrome_partitioning/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n \cdot 2^n)$. There are at most $2^{n-1}$ partitions (worst case when all characters are identical, e.g., `"aaaa..."`), and each partition has total string length $n$ to copy into `result`. DP precomputation takes $O(n^2)$, which is dominated by $O(n \cdot 2^n)$.
- **Auxiliary Space:** $O(n^2)$ for the `isPal` DP table plus $O(n)$ for the recursion stack and `current` vector (excluding the output).
- **Total Space:** $O(n \cdot 2^n)$ in the worst case to store all partitions.

---

## H. Dry Run
Input: `s = "aab"`

1. `isPal` table: `isPal[0][0]=T`, `isPal[0][1]=T` (`"aa"`), `isPal[1][1]=T`, `isPal[2][2]=T`, others `F`.
2. `backtrack(0, [])`:
   - `end=0` (`"a"` is pal): `current=["a"]`, `backtrack(1, ["a"])`:
     - `end=1` (`"a"` is pal): `current=["a","a"]`, `backtrack(2, ["a","a"])`:
       - `end=2` (`"b"` is pal): `current=["a","a","b"]`, `backtrack(3)` -> record `["a","a","b"]`.
     - `end=2` (`"ab"` not pal): skipped.
   - `end=1` (`"aa"` is pal): `current=["aa"]`, `backtrack(2, ["aa"])`:
     - `end=2` (`"b"` is pal): `current=["aa","b"]`, `backtrack(3)` -> record `["aa","b"]`.
   - `end=2` (`"aab"` not pal): skipped.

Output: `[["a","a","b"], ["aa","b"]]`.

---

## I. Edge Cases
- Single character `s = "a"`: Returns `[["a"]]`.
- All identical characters `s = "aaa"`: All substrings are palindromes, producing $2^{3-1} = 4$ partitions.
- No multi-character palindromes `s = "abc"`: Returns `[["a","b","c"]]`.

---

## J. Correctness Explanation
- **Completeness & Validity:** Every partition of `s` is uniquely determined by the length of its first piece `s[0..end]`, followed by a valid partition of `s[end+1..n-1]`. Because we check `isPal[start][end]` before recursing and `isPal` accurately reflects palindrome substrings (`s[i] == s[j]` and either length $\le 3$ or inner substring is a palindrome), every recorded partition consists solely of palindromes, and all valid partitions are found.

---

## K. Additional Learning Information
- **Key Takeaway:** Precomputing `isPal[i][j]` in $O(n^2)$ eliminates redundant two-pointer palindrome checks inside the exponential backtracking tree.
- **Pattern:** P84 · Choose-Explore-Unchoose, P161 · DP on Strings.
- **Common Mistakes:**
  - Computing `isPal` in top-down order (`i` from `0` to `n - 1`) instead of bottom-up (`i` from `n - 1` down to `0`), which reads uninitialized `isPal[i + 1][j - 1]`.
  - Off-by-one in `s.substr(start, end - start + 1)`.
- **Interview Tips:** Discuss the trade-off between $O(n^2)$ DP table space vs. $O(1)$ space two-pointer check on the fly: for $n \le 16$, $O(n^2)$ is negligible and makes the inner loop $O(1)$.
- **Related Concepts:** Palindrome Partitioning II (LeetCode 132 — minimum cuts using DP).
