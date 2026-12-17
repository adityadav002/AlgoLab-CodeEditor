# L16 · Accounts Merge

## A. Problem Information
- **ID:** L16 (Numeric ID: 239)
- **Title:** Accounts Merge
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/accounts-merge/
- **Topic(s):** Graphs, Union-Find (DSU), Hash Table, Sorting
- **Pattern:** P135 · Union-Find (DSU)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** find with path compression + union by size/rank; failed union => cycle; track component count.
- **What You Learn:** Group by shared key
- **Complexity:** ~O(alpha(n)) per op
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a list `accounts` where `accounts[i] = [name, email1, email2, ...]`, two accounts belong to the same person if they share **at least one common email** (even if they have the same name without a shared email, they might be different people). Merge all accounts belonging to the same person, and return each merged account as `[name, sorted_emails...]`.

- **Constraints:**
  - `1 <= accounts.length <= 1000`
  - `2 <= accounts[i].length <= 10`
  - `1 <= accounts[i][j].length <= 30`
  - `accounts[i][0]` consists of English letters; `accounts[i][j]` (`j > 0`) are valid emails.
- **Key Observations:**
  - Account names are **not** unique identifiers; **emails** are the unique keys that link accounts together.
  - Merging is transitive: if Account 0 shares an email with Account 1, and Account 1 shares an email with Account 2, then Accounts 0, 1, and 2 all belong to the same person.

## D. Intuition
Treat each account index `0 .. n - 1` as a node in a DSU. As we scan each email in `accounts[i]`, record the first account `emailToAccount[email] = i` that owns it. If the email was already seen in an earlier account `prev`, union `i` and `prev`. After processing all accounts, every unique email belongs to a single connected component (identified by `dsu.find(accIdx)`), and we just group, sort, and prepend the owner's name.

## E. Optimal Approach
1. Initialize `DSU` for `n = accounts.size()` accounts and an `unordered_map<string, int> emailToAccount`.
2. For each account `i` from `0` to `n - 1`:
   - For each email in `accounts[i]` (starting at index `1`):
     - If `email` is not in `emailToAccount`, insert `(email, i)`.
     - Otherwise, `dsu.unite(i, emailToAccount[email])`.
3. Create `unordered_map<int, vector<string>> merged`. Iterate over every `(email, accIdx)` in `emailToAccount`:
   - Find `root = dsu.find(accIdx)` and append `email` to `merged[root]`.
4. For each `(root, emails)` in `merged`:
   - Sort `emails` lexicographically.
   - Build `[accounts[root][0], emails...]` and add to `result`.
5. Return `result`.

- **Alternative / Trade-off:** Build an adjacency graph between emails (connecting the first email of each account to the rest) and run DFS/BFS to collect connected components. Both DSU on account indices and DFS on email graphs run in $O(M \log M)$ time (dominated by sorting, where $M$ is total email characters/count). DSU on account indices keeps the union structure small ($n \le 1000$) and avoids building an explicit adjacency list.

## F. C++ Solution
Uses `DSU` over account indices `0..n-1` combined with `unordered_map<string, int>` to link accounts sharing any email, followed by grouping and `std::sort`.

See [`solution.cpp`](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L16_accounts_merge/solution.cpp).

## G. Complexity Analysis
Let $N$ be the number of accounts, $K$ be the maximum number of emails per account, and $M = N \cdot K$ be the total number of emails (each of length at most $L \le 30$).
- **Time Complexity:** $O(M \cdot L \cdot \alpha(N) + M \log M \cdot L)$. Hashing/looking up $M$ emails takes $O(M \cdot L)$ average time, DSU operations take $O(M \cdot \alpha(N))$, and sorting the deduplicated emails per component takes $O(M \log M \cdot L)$ in the worst case.
- **Auxiliary Space:** $O(M \cdot L)$ for `emailToAccount`, `merged`, and `DSU` ($O(N)$).
- **Total Space:** $O(M \cdot L)$ including the output.

## H. Dry Run
Input:
- `0`: `["John", "a@m", "b@m"]`
- `1`: `["John", "c@m"]`
- `2`: `["John", "a@m", "d@m"]`
1. `i = 0`: `emailToAccount["a@m"] = 0`, `emailToAccount["b@m"] = 0`.
2. `i = 1`: `emailToAccount["c@m"] = 1`.
3. `i = 2`: `"a@m"` already mapped to `0` → `dsu.unite(2, 0)`. `"d@m"` mapped to `2`.
4. Group by `dsu.find(accIdx)`:
   - Root `0`: `["a@m", "b@m", "d@m"]` → sort → `["John", "a@m", "b@m", "d@m"]`.
   - Root `1`: `["c@m"]` → `["John", "c@m"]`.

## I. Edge Cases
- **Duplicate emails within the same account:** `emailToAccount` maps the email to `i`, and `dsu.unite(i, i)` is a no-op; iterating over `emailToAccount` naturally deduplicates emails!
- **Two different people with the same name and no shared emails:** They remain in separate DSU components and are returned as separate accounts.
- **Single account with unsorted emails:** Still sorted properly in step 4.

## J. Correctness Explanation
Two accounts belong to the same person iff there is a chain of shared emails connecting them—which is precisely the equivalence relation induced by unioning any two accounts that share an email. Iterating over the keys of `emailToAccount` guarantees every distinct email appears **exactly once** in the output, grouped under its component's representative `root`, whose name `accounts[root][0]` is shared by all accounts in that component.

## K. Additional Learning Information
- **Key Takeaway:** When grouping records by shared keys (emails, phone numbers, IDs), map `key -> first_record_id` and `unite(current_id, first_record_id)` with DSU.
- **Pattern:** `P135 · Union-Find (DSU)`.
- **Common Mistakes:**
  - Grouping by `name` instead of by `email` (different people can have the same name).
  - Forgetting to deduplicate emails when an account lists the same email twice.
  - Forgetting to sort the emails lexicographically.
- **Interview Tips:** Highlight why iterating over `emailToAccount` automatically deduplicates emails and keeps the DSU size bounded by `accounts.length` rather than total emails.
- **Related Concepts:** Sentence Similarity II (LC 737), Evaluate Division (LC 399).
