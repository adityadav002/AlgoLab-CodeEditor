# K14 · Fractional Knapsack

## A. Problem Information
- **ID:** K14 (Numeric ID: 220)
- **Title:** Fractional Knapsack
- **Platform:** GfG
- **URL:** https://www.google.com/search?q=Fractional%20Knapsack%20geeksforgeeks
- **Topic(s):** Greedy, Sorting
- **Pattern:** P125 · Fractional Knapsack
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** Sort by value/weight; take greedily and split the last item (0/1 knapsack is NOT greedy).
- **What You Learn (Hint/Learning):** Ratio sort; why 0/1 differs
- **Complexity:** `O(n log n)`
- **Link Note:** GfG: link is a search - open the GfG result
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given `val[]` and `wt[]` representing the values and weights of `n` items, and a knapsack of capacity `W` (`capacity`), find the maximum total value you can put in the knapsack. Unlike 0/1 Knapsack, you are allowed to take **fractions** of an item.
- **Output:** Return the maximum value as a `double`.
- **Constraints:**
  - `1 <= val.size() = wt.size() <= 10^5`
  - `1 <= val[i], wt[i] <= 10^4`
  - `1 <= capacity <= 10^9`
- **Key Observations:**
  - Every unit of weight should be filled with the item having the highest **value-per-unit-weight** ratio (`val[i] / wt[i]`).
  - Because items are divisible, there is never wasted leftover capacity (unless total weight of all items $\le$ `capacity`).

---

## D. Intuition
Think of each item as a liquid or gold dust with a price per kilogram `val[i] / wt[i]`. To maximize total money in a bag of capacity `W`, you should always pour in as much of the most expensive dust per kg as possible until either that dust runs out or the bag is full, then move to the next most expensive dust, and so on.

Why does **0/1 Knapsack** fail with this greedy? In 0/1 Knapsack, you cannot take a fraction, so taking a high-ratio item might leave a small awkward gap that wastes capacity, whereas a slightly lower-ratio item might fill the bag completely for a higher total value.

---

## E. Optimal Approach
1. Create an index array `idx = [0, 1, ..., n - 1]`.
2. Sort `idx` by `val[i] / wt[i]` descending using exact cross-multiplication:
   `1LL * val[a] * wt[b] > 1LL * val[b] * wt[a]`.
3. Initialize `totalValue = 0.0`, `remaining = capacity`.
4. For each `i` in `idx`:
   - If `remaining == 0`, break.
   - If `wt[i] <= remaining`: take the whole item (`totalValue += val[i]`, `remaining -= wt[i]`).
   - Else: take the fraction `remaining / wt[i]` of item `i` (`totalValue += (double)val[i] * remaining / wt[i]`, `remaining = 0`).
5. Return `totalValue`.

**Alternatives & Trade-offs:**
- *Floating-point ratio comparator:* Computing `(double)val[a] / wt[a] > (double)val[b] / wt[b]` works in most cases, but `long long` cross-multiplication avoids floating-point rounding issues in strict weak ordering.

---

## F. C++ Solution
Uses `std::iota` to create an index array, sorts by exact `long long` cross-multiplied ratios, and accumulates the fractional total. (Note: Older GfG versions used `double fractionalKnapsack(int W, Item arr[], int n)`; modern GfG uses `vector<int>& val, vector<int>& wt, int capacity`.)

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/K14_fractional_knapsack/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ — sorting `n` indices takes $O(n \log n)$, followed by an $O(n)$ greedy pass.
- **Auxiliary Space Complexity:** $O(n)$ — for the `idx` vector of size `n`.
- **Total Space Complexity:** $O(n)$.

---

## H. Dry Run
Example: `val = [60, 100, 120]`, `wt = [10, 20, 30]`, `capacity = 50`
- Ratios: item 0 = `6.0`, item 1 = `5.0`, item 2 = `4.0`.
- Sorted `idx = [0, 1, 2]`.
- `i = 0`: `wt[0] = 10 <= 50` -> `totalValue = 60.0`, `remaining = 40`.
- `i = 1`: `wt[1] = 20 <= 40` -> `totalValue = 160.0`, `remaining = 20`.
- `i = 2`: `wt[2] = 30 > 20` -> `totalValue += 120.0 * 20 / 30 = 80.0` -> `totalValue = 240.0`, `remaining = 0`.
- Return `240.0`.

---

## I. Edge Cases
- **Capacity is 0:** Loop breaks immediately, returns `0.0`.
- **Total weight of all items $\le$ capacity:** Every item is taken in full without any fractional split.
- **Equal ratios:** Cross-multiplication returns `false` on ties (`>`), satisfying strict weak ordering for `std::sort`.

---

## J. Correctness Explanation
**Exchange Argument:** Suppose an optimal solution differs from the greedy solution. Let `i` be the highest-ratio item where the optimal solution takes less than the greedy solution, and `j` be a lower-ratio item (`val[i]/wt[i] >= val[j]/wt[j]`) that the optimal solution takes instead. Replacing $\epsilon$ weight of `j` with $\epsilon$ weight of `i` keeps total weight unchanged and changes total value by $\epsilon (\frac{\text{val}[i]}{\text{wt}[i]} - \frac{\text{val}[j]}{\text{wt}[j]}) \ge 0$. Thus greedy is optimal.

---

## K. Additional Learning Information
- **Key Takeaway:** Divisible items make value-density (`val/wt`) greedy optimal; indivisible items (0/1 Knapsack) require DP.
- **Pattern:** P125 · Fractional Knapsack.
- **Common Mistakes:**
  - Integer division `val[i] / wt[i]` instead of `double` or `long long` cross-multiplication.
  - Using `>=` in the `std::sort` comparator (violates strict weak ordering and can cause segfaults).
- **Interview Tips:** Be ready to give a quick counterexample for why greedy fails on 0/1 Knapsack (e.g., `W = 50`, items `(val=60, wt=10)`, `(100, 20)`, `(120, 30)` vs `W = 50`, `(60, 10)`? Better: `W = 4`, `(3, 3)` ratio 1, `(2, 2)` ratio 1, or `W = 10`, `(60, 6)` ratio 10, `(50, 5)` ratio 10, `(50, 5)` ratio 10 -> greedy takes `(60, 6)` and gets 60 instead of 100!).
- **Related Concepts:** 0/1 Knapsack (DP), Job Sequencing with Deadlines, Maximum Units on a Truck (LC 1710).
