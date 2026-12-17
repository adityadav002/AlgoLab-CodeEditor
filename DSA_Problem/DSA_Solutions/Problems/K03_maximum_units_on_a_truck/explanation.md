# K03 · Maximum Units on a Truck

## A. Problem Information
- **ID:** K03
- **Title:** Maximum Units on a Truck
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/maximum-units-on-a-truck/
- **Topic(s):** Greedy, Sorting, Array
- **Pattern:** P126 · Sorting-Based Greedy
- **Difficulty:** Easy (Level: Easy)

## B. Original Information from Excel
- **Approach:** Find the sort key that makes the local choice safe; test it against a small counterexample.
- **What You Learn (Hint / Learning):** Sort by value density
- **Complexity:** O(n log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
You are given `boxTypes` where `boxTypes[i] = [numberOfBoxes_i, numberOfUnitsPerBox_i]` and an integer `truckSize` (the maximum total number of boxes the truck can hold). Return the maximum total number of units that can be put on the truck.

- **Input:** `vector<vector<int>>& boxTypes`, `int truckSize`.
- **Output:** `int` — maximum total units.
- **Constraints:**
  - `1 <= boxTypes.length <= 1000`
  - `1 <= numberOfBoxes_i, numberOfUnitsPerBox_i <= 1000`
  - `1 <= truckSize <= 10^6`
- **Key Observations:**
  - Every box occupies exactly **1 unit of truck capacity** regardless of its type!
  - Therefore, `numberOfUnitsPerBox_i` *is* the value density (units per slot).

## D. Intuition
This is the fractional/unit-weight knapsack problem: every box takes 1 slot on the truck, and we want to maximize total units. Naturally, we should fill the truck with the boxes that carry the most units per box first, taking as many of the highest-unit box type as fit, then moving to the next highest, until the truck is full or we run out of boxes.

## E. Optimal Approach
1. Sort `boxTypes` in descending order of `unitsPerBox` (`box[1]`).
2. Initialize `totalUnits = 0`.
3. For each `[numBoxes, unitsPerBox]` in `boxTypes`:
   - Take `count = min(truckSize, numBoxes)` boxes.
   - Add `count * unitsPerBox` to `totalUnits`.
   - Subtract `count` from `truckSize`.
   - If `truckSize == 0`, break early.
4. Return `totalUnits`.

**Alternative:** Since `1 <= unitsPerBox <= 1000`, counting sort / bucket sort achieves $O(n + U)$ time where $U = 1000$, though $O(n \log n)$ with `std::sort` is already instantaneous for $n \le 1000$.

## F. C++ Solution
Sorts `boxTypes` by `box[1]` descending and greedily loads boxes until `truckSize` reaches 0.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/K03_maximum_units_on_a_truck/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ where $n = \text{boxTypes.size()}$ for sorting, followed by $O(n)$ greedy selection.
- **Auxiliary Space Complexity:** $O(\log n)$ for `std::sort`'s stack space.
- **Total Space Complexity:** $O(n)$ including input storage.

## H. Dry Run
Input: `boxTypes = [[1, 3], [2, 2], [3, 1]]`, `truckSize = 4`
1. Sorted by `unitsPerBox` descending: `[[1, 3], [2, 2], [3, 1]]`.
2. `[1, 3]`: `count = min(4, 1) = 1`. `totalUnits = 3`, `truckSize = 3`.
3. `[2, 2]`: `count = min(3, 2) = 2`. `totalUnits = 3 + 4 = 7`, `truckSize = 1`.
4. `[3, 1]`: `count = min(1, 3) = 1`. `totalUnits = 7 + 1 = 8`, `truckSize = 0` -> break.
Return `8`.

## I. Edge Cases
- **`truckSize` larger than total boxes:** Loop finishes all box types and returns the sum of all units.
- **`truckSize` smaller than first box type:** `min(truckSize, box[0])` takes `truckSize` boxes and breaks immediately.
- **Max possible units:** `1000 * 1000 * 1000 = 10^9`, which fits safely in a signed 32-bit `int`.

## J. Correctness Explanation
Because all boxes have equal weight (1 slot each), any valid load of $K \le \text{truckSize}$ boxes can be improved by replacing a box of fewer units with an unused box of more units. When no unused box has more units than any loaded box, the load consists of the `min(truckSize, totalBoxes)` boxes with the largest `unitsPerBox`, which is exactly what sorting descending and taking greedily produces.

## K. Additional Learning Information
- **Key Takeaway:** Equal-weight items maximize value by sorting by value descending; unequal-weight fractional items maximize value by sorting by value/weight density.
- **Pattern:** P126 · Sorting-Based Greedy.
- **Common Mistakes:**
  - Sorting by `numberOfBoxes` or `numberOfBoxes * unitsPerBox` instead of `unitsPerBox`.
- **Interview Tips:** Mention the $O(n + 1000)$ bucket sort optimization if the interviewer asks how to beat $O(n \log n)$ given the small value range.
- **Related Concepts:** Fractional Knapsack.
