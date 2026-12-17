# K02 · Lemonade Change

## A. Problem Information
- **ID:** K02
- **Title:** Lemonade Change
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/lemonade-change/
- **Topic(s):** Greedy, Simulation
- **Pattern:** P126 · Sorting-Based Greedy
- **Difficulty:** Easy (Level: Foundation)

## B. Original Information from Excel
- **Approach:** Find the sort key that makes the local choice safe; test it against a small counterexample.
- **What You Learn (Hint / Learning):** Local choice is safe
- **Complexity:** O(n log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Each lemonade costs \$5. Customers stand in a queue and pay with a \$5, \$10, or \$20 bill (`bills[i]`). Starting with no change, return `true` if you can provide every customer with the exact change in order, or `false` otherwise.

- **Input:** `vector<int>& bills` (elements in `{5, 10, 20}`).
- **Output:** `bool`.
- **Constraints:**
  - `1 <= bills.length <= 10^5`
  - `bills[i]` is either `5`, `10`, or `20`.
- **Key Observations:**
  - Customers must be served in order (no sorting of `bills`).
  - \$20 bills are never useful as change, so we only need to track counts of \$5 (`fives`) and \$10 (`tens`) bills.
  - For a \$20 bill, there are two ways to make \$15 change: `10 + 5` or `5 + 5 + 5`.

## D. Intuition
\$5 bills are strictly more versatile than \$10 bills: a \$5 bill can be used as change for both \$10 and \$20 bills, whereas a \$10 bill can *only* be used as part of change for a \$20 bill. Therefore, whenever we need to give \$15 change for a \$20 bill, we should greedily use `10 + 5` if possible, saving our precious \$5 bills for future \$10 customers.

## E. Optimal Approach
1. Initialize `fives = 0`, `tens = 0`.
2. Iterate through each `bill` in `bills`:
   - If `bill == 5`: `++fives`.
   - If `bill == 10`: if `fives == 0`, return `false`; otherwise `--fives`, `++tens`.
   - If `bill == 20`:
     - If `tens > 0 && fives > 0`: `--tens`, `--fives`.
     - Else if `fives >= 3`: `fives -= 3`.
     - Else: return `false`.
3. Return `true`.

## F. C++ Solution
Simulates the queue in a single $O(n)$ pass with two integer counters `fives` and `tens`, always preferring `10 + 5` over `5 + 5 + 5` when making \$15 change.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/K02_lemonade_change/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ where $n = \text{bills.size()}$ (even faster than the $O(n \log n)$ template note in Excel since no sorting is needed).
- **Auxiliary Space Complexity:** $O(1)$ using only two integer counters.
- **Total Space Complexity:** $O(n)$ including input array, $O(1)$ extra.

## H. Dry Run
Input: `bills = [5, 5, 5, 10, 20]`
1. `5`: `fives = 1, tens = 0`
2. `5`: `fives = 2, tens = 0`
3. `5`: `fives = 3, tens = 0`
4. `10`: `fives = 2, tens = 1`
5. `20`: `tens > 0 && fives > 0` -> `fives = 1, tens = 0`
All served -> return `true`.

## I. Edge Cases
- **First bill is `10` or `20`:** `fives == 0` -> immediately returns `false`.
- **All `5`s:** Always returns `true`.
- **Three `5`s followed by `20`:** `tens == 0` but `fives == 3` -> uses `5 + 5 + 5`, returns `true`.

## J. Correctness Explanation
Every \$10 bill in our register can only ever leave as part of a \$15 change for a \$20 bill. Suppose an optimal sequence of change-making exists and at some \$20 bill it used `5 + 5 + 5` even though a `10` was available. Swapping that `10 + 5` for `5 + 5 + 5` leaves us with one more `5` and one fewer `10` — and since two `5`s can do everything a `10` can do (and more!), any future valid change remains valid. Thus the greedy choice is always safe.

## K. Additional Learning Information
- **Key Takeaway:** When two resources can substitute for each other asymmetrically (\$5 can replace \$10 in pairs, but \$10 cannot replace \$5), spend the less flexible resource first.
- **Pattern:** P126 · Sorting-Based Greedy (Greedy Choice Property).
- **Common Mistakes:**
  - Spending `5 + 5 + 5` before `10 + 5` on a \$20 bill.
  - Trying to track \$20 bills unnecessarily.
- **Interview Tips:** Explain the dominance argument: having `(fives + 2, tens - 1)` is strictly better than `(fives, tens)` for all future states.
- **Related Concepts:** Coin Change (canonical coin systems).
