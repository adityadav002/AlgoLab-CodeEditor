# C13 · Maximum Points You Can Obtain from Cards

## A. Problem Information
- **ID:** C13
- **Title:** Maximum Points You Can Obtain from Cards
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/
- **Topic(s):** Sliding Window, Array, Prefix Sum
- **Pattern:** P30 · Fixed-Size Sliding Window
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `Build the first window, then slide: add a[i], remove a[i-k]. Handle n < k.`
- **What You Learn (Hint / Learning):** `Complement window trick`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
There are several cards arranged in a row, and each card has an associated number of points given in the integer array `cardPoints`.
In one step, you can take one card from the **beginning** or from the **end** of the row. You have to take **exactly `k` cards**.
Your score is the sum of the points of the cards you have taken. Return the **maximum score** you can obtain.

**Input:** `vector<int>& cardPoints`, `int k` (`1 <= cardPoints.length <= 10^5`, `1 <= cardPoints[i] <= 10^4`, `1 <= k <= cardPoints.length`).
**Output:** `int` — maximum points obtainable by picking `k` cards from the two ends.

**Key Observations:**
- Taking `k` cards from the left and right ends leaves `n - k` **contiguous** cards remaining in the middle.
- Since the total sum of all cards is fixed, maximizing the sum of the `k` chosen cards is equivalent to **minimizing the sum of the remaining contiguous subarray of size `n - k`**.

---

## D. Intuition
Instead of trying all splits `(leftCount, k - leftCount)` with prefix/suffix sums, we flip the problem to its complement: find a fixed-size sliding window of length `windowSize = n - k` with the **minimum** sum. Subtracting that minimum window sum from `totalSum` gives the maximum possible score.

---

## E. Optimal Approach
1. Compute `totalSum` of all elements in `cardPoints`.
2. Let `windowSize = n - k`. If `windowSize == 0` (i.e., `k == n`), return `totalSum`.
3. Compute the sum of the first window `cardPoints[0 .. windowSize - 1]`. Initialize `minWindowSum = windowSum`.
4. Slide the window for `i` from `windowSize` to `n - 1`:
   - `windowSum += cardPoints[i] - cardPoints[i - windowSize]`.
   - `minWindowSum = min(minWindowSum, windowSum)`.
5. Return `totalSum - minWindowSum`.

---

## F. C++ Solution
Uses a fixed-size sliding window of length `n - k` over `cardPoints` with `long long` sums to prevent overflow.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/C13_maximum_points_you_can_obtain_from_cards/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n = \text{cardPoints.size()}$. Computing `totalSum` and sliding the window each take linear time.
- **Auxiliary Space Complexity:** $O(1)$, using only scalar variables.
- **Total Space Complexity:** $O(n)$ including the input vector `cardPoints`.

---

## H. Dry Run
Input: `cardPoints = [1, 2, 3, 4, 5, 6, 1]`, `k = 3`
- `n = 7`, `totalSum = 22`, `windowSize = 7 - 3 = 4`.
- Initial window `[1, 2, 3, 4]`: `windowSum = 10`, `minWindowSum = 10`.
- `i = 4`: add `5`, remove `1` -> `[2, 3, 4, 5]`, `windowSum = 14`, `min = 10`.
- `i = 5`: add `6`, remove `2` -> `[3, 4, 5, 6]`, `windowSum = 18`, `min = 10`.
- `i = 6`: add `1`, remove `3` -> `[4, 5, 6, 1]`, `windowSum = 16`, `min = 10`.
- Result: `22 - 10 = 12` (corresponding to picking `1` from left and `6, 1`? Wait: `5, 6, 1` from the right = `12`).

---

## I. Edge Cases
- **`k == n` (`windowSize == 0`):** Handled explicitly before the loop; returns `totalSum`.
- **`k == 1` (`windowSize == n - 1`):** Finds minimum sum of `n - 1` elements, leaving either `cardPoints[0]` or `cardPoints[n - 1]`.
- **All cards equal:** Every window has the same sum, returns `k * cardPoints[0]`.

---

## J. Correctness Explanation
Every valid selection of `k` cards consists of `p` cards from the prefix and `k - p` cards from the suffix ($0 \le p \le k$). The unpicked cards form the contiguous subarray `cardPoints[p .. p + (n - k) - 1]` of length `n - k`.
- Conversely, every contiguous subarray of length `n - k` starting at `p` ($0 \le p \le k$) leaves `p` cards on the left and `k - p` cards on the right, totaling `k` cards.
- Thus there is a bijection between valid `k`-card selections and contiguous windows of length `n - k`, and maximizing the picked sum is identical to minimizing the unpicked window sum.

---

## K. Additional Learning Information
- **Key Takeaway:** When picking elements from both ends of an array, consider the **complement** contiguous subarray in the middle.
- **Pattern:** P30 · Fixed-Size Sliding Window.
- **Common Mistakes:**
  - Forgetting the `windowSize == 0` (`k == n`) guard, which would cause an out-of-bounds or zero-step issue if not handled.
  - Using `int` for `totalSum` if card values were larger (using `long long` is safer).
- **Interview Tips:** Mention the alternative $O(k)$ time / $O(1)$ space approach (take first `k` from left, then swap `cardPoints[k - 1 - i]` out for `cardPoints[n - 1 - i]` in `k` steps), which is even faster when $k \ll n$.
- **Related Concepts:** Fixed-Size Sliding Window, Prefix & Suffix Sums.
