# Smallest Sufficient Team

## A. Problem Information
- **ID:** N13
- **Title:** Smallest Sufficient Team
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/smallest-sufficient-team/
- **Topic(s):** N Bit Manipulation
- **Pattern:** P164 · Bitmask DP (Primary), P176 · Bitmask DP (bit view) (Secondary)
- **Difficulty:** Hard (Level: Advanced)

## B. Original Information from Excel
- **Approach:** dp[mask] over subsets when n <= ~20; iterate masks and transitions with bit operations.
- **What You Learn (Hint/Learning):** Skills as a mask
- **Complexity:** O(2^n * n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a list of required skills `req_skills` and a list `people` where `people[i]` is the list of skills possessed by person `i`, return any **sufficient team** of the smallest possible size (represented by the indices of the people). A team is sufficient if for every skill in `req_skills`, at least one person in the team has that skill. It is guaranteed that a sufficient team exists.

**Constraints:**
- $1 \le \text{req\_skills.length} \le 16$
- $1 \le \text{people.length} \le 60$
- All strings in `req_skills` are unique, and every skill in `people[i]` is in `req_skills`.

## D. Intuition
This is the classic **Set Cover** problem, which is NP-hard in general, but here the number of required skills $M \le 16$. That means there are at most $2^{16} = 65,536$ subsets of skills!

We can represent any subset of skills as an $M$-bit integer `mask` and each person's skills as a bitmask `personMask[i]`. Then we run 0/1 Knapsack-style **Bitmask DP**: `dp[mask]` = minimum number of people needed to cover skill set `mask`.

## E. Optimal Approach
1. Map each skill string in `req_skills` to a bit index `0..m-1`.
2. Convert each `people[i]` into a bitmask `personMask[i]`. Skip anyone with `personMask[i] == 0`.
3. Initialize:
   - `dp[0] = 0`, and `dp[mask] = INT_MAX` for all `mask > 0`.
   - `parentMask[mask]` and `parentPerson[mask]` arrays to reconstruct the chosen team without copying vectors during DP transitions.
4. For each person `i` (with `pm = personMask[i]`):
   - Iterate `mask` from `(1 << m) - 1` down to `0`:
     - If `dp[mask] != INT_MAX`, let `nextMask = mask | pm`.
     - If `dp[mask] + 1 < dp[nextMask]`, update `dp[nextMask] = dp[mask] + 1`, `parentMask[nextMask] = mask`, and `parentPerson[nextMask] = i`.
5. Backtrack from `curr = (1 << m) - 1` down to `0` using `parentPerson[curr]` and `parentMask[curr]` to collect the team indices.

## F. C++ Solution
Uses 0/1 Bitmask DP with parent pointers (`parentMask`, `parentPerson`) for $O(1)$ space per DP state instead of storing `vector<int>` inside every DP state.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/N13_smallest_sufficient_team/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(P \cdot 2^M + \sum |people[i]|)$, where $P = \text{people.length} \le 60$ and $M = \text{req\_skills.length} \le 16$. Each person updates up to $2^M$ states in $O(1)$ per state.
- **Auxiliary Space Complexity:** $O(2^M + P + M)$ for `dp`, `parentMask`, `parentPerson`, `personMask`, and the skill map.
- **Total Space Complexity:** $O(2^M + P + M + \text{input})$.

## H. Dry Run
`req_skills = ["java", "nodejs", "reactjs"]` (`m = 3`, bits `0, 1, 2`),
`people = [["java"], ["nodejs"], ["nodejs", "reactjs"]]` -> `personMask = [1 (001), 2 (010), 6 (110)]`.
- Start: `dp[0] = 0`.
- Person 0 (`pm = 1`): `dp[1] = 1` (`parentMask[1] = 0, parentPerson[1] = 0`).
- Person 1 (`pm = 2`): `dp[3] = 2` (`parent: 1, p1`), `dp[2] = 1` (`parent: 0, p1`).
- Person 2 (`pm = 6`):
  - From `mask = 1`: `1 | 6 = 7`, `dp[1] + 1 = 2 < INT_MAX` -> `dp[7] = 2` (`parentMask[7] = 1, parentPerson[7] = 2`).
  - From `mask = 0`: `dp[6] = 1`.
- Backtrack from `7`: `parentPerson[7] = 2`, `curr = 1`; `parentPerson[1] = 0`, `curr = 0`.
- Team: `[2, 0]` (or `[0, 2]`).

## I. Edge Cases
- A person has no skills (`people[i] = []`): `pm == 0`, skipped.
- One person has all skills (`pm == (1 << m) - 1`): `dp[fullMask] = 1`, returns `[i]`.
- `m = 1`: `totalMasks = 2`, returns the first person who has that skill.

## J. Correctness Explanation
**Invariant:** After processing people `0..i`, `dp[mask]` holds the minimum number of people from `{0..i}` whose union of skills equals `mask` (or `INT_MAX` if unreachable), and the `parentMask`/`parentPerson` chain from `mask` to `0` encodes a valid team achieving `dp[mask]`.

Iterating `mask` in reverse order (`totalMasks - 1` down to `0`) ensures each person `i` is considered at most once per team, and because `nextMask = mask | pm >= mask`, `parentMask[nextMask] = mask` strictly decreases when `nextMask > mask` (and `dp[mask] + 1 < dp[nextMask]` can never trigger when `nextMask == mask`), guaranteeing the parent chain is acyclic and terminates at `0`.

## K. Additional Learning Information
- **Key Takeaway:** When the universe size $M \le 16$–$20$, Set Cover is solved optimally via Bitmask DP.
- **Pattern:** Bitmask DP (0/1 subset transitions).
- **Common Mistakes:**
  - Storing `vector<int>` in every `dp[mask]` entry, causing excessive memory allocations and copies.
  - Iterating `mask` forward without care when transitions can self-loop or reuse the same item.
- **Interview Tips:** Mention the parent-pointer trick to avoid vector copying, and optionally pruning dominated people (if `personMask[a]` is a subset of `personMask[b]`, person `a` is redundant).
- **Related Concepts:** Set Cover, SOS (Sum over Subsets) DP, Travelling Salesperson Problem (TSP) Bitmask DP.
