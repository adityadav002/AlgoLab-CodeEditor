# D15 · Koko Eating Bananas

## A. Problem Information
- **ID:** D15
- **Title:** Koko Eating Bananas
- **Platform:** LeetCode (Problem 875)
- **URL:** https://leetcode.com/problems/koko-eating-bananas/
- **Topic(s):** Binary Search, Array
- **Pattern:** P43 · Binary Search on Answer
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Define a monotone feasible(x); search the answer range; set lo/hi from the data; check feasibility greedily.
- **What You Learn (Hint / Learning):** Feasibility function
- **Complexity:** O(log R * check)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** There are `n` piles of bananas, the $i$-th pile has `piles[i]` bananas. Koko can decide her eating speed `k` (bananas/hour). Each hour, she chooses one pile and eats `k` bananas (or the whole pile if `< k`). Return the minimum integer `k` such that she can eat all the bananas within `h` hours.
- **Input / Output:**
  - Input: `vector<int>& piles`, `int h`.
  - Output: `int` — minimum eating speed `k`.
- **Constraints:**
  - $1 \le \text{piles.length} \le 10^4$
  - $\text{piles.length} \le h \le 10^9$
  - $1 \le \text{piles}[i] \le 10^9$
- **Key Observations:**
  - At speed `k`, pile `p` takes $\lceil p / k \rceil = (p + k - 1) / k$ hours.
  - Total hours is monotonically non-increasing as `k` increases.
  - Minimum possible speed is `1`, and maximum needed speed is `max(piles)` (since `h >= piles.length`, eating each pile in 1 hour is always feasible).

## D. Intuition
Instead of guessing `k` linearly from `1` to `max(piles)`, observe that if Koko can finish all piles at speed `k`, she can also finish at any speed `k' > k`. This monotonicity lets us binary search over `[1, max(piles)]` for the smallest `k` where `totalHours(k) <= h`.

## E. Optimal Approach
1. Set `lo = 1`, `hi = *max_element(piles.begin(), piles.end())`.
2. Define `canFinish(speed)`: sum `(p + speed - 1) / speed` in a `long long` accumulator; return `hours <= h`.
3. Binary search while `lo < hi`:
   - `mid = lo + (hi - lo) / 2`.
   - If `canFinish(mid)` is true, `hi = mid`; else `lo = mid + 1`.
4. Return `lo`.

**Alternatives / Trade-offs:**
- Linear search on `k` takes $O(n \cdot \max(\text{piles}))$, which times out since $\max(\text{piles}) \le 10^9$. Binary search reduces the factor to $\log(\max(\text{piles})) \le 30$.

## F. C++ Solution
The solution implements binary search on answer in `Solution::minEatingSpeed` using `<vector>` and `<algorithm>`.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D15_koko_eating_bananas/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log M)$, where $n = \text{piles.length}$ and $M = \max(\text{piles})$.
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(n)$ for the input array.

## H. Dry Run
Input: `piles = [3, 6, 7, 11]`, `h = 8`
1. `lo = 1, hi = 11`.
2. `mid = 6`: hours = `1 + 1 + 2 + 2 = 6 <= 8` $\implies$ `hi = 6`.
3. `lo = 1, hi = 6`. `mid = 3`: hours = `1 + 2 + 3 + 4 = 10 > 8` $\implies$ `lo = 4`.
4. `lo = 4, hi = 6`. `mid = 5`: hours = `1 + 2 + 2 + 3 = 8 <= 8` $\implies$ `hi = 5`.
5. `lo = 4, hi = 5`. `mid = 4`: hours = `1 + 2 + 2 + 3 = 8 <= 8` $\implies$ `hi = 4`.
6. `lo == hi == 4` $\implies$ return `4`.

## I. Edge Cases
- **`h == piles.length`:** Each pile must take 1 hour, so answer is `max(piles)`.
- **Large `piles[i]` and small `speed`:** Total `hours` can exceed 32-bit `int` ($10^4 \times 10^9 = 10^{13}$), so `hours` MUST be `long long`.
- **Single pile (`n = 1`):** `ceil(piles[0] / h)` is returned naturally.

## J. Correctness Explanation
The feasibility predicate `canFinish(k)` is monotone: if `k1 < k2`, then $\lceil p / k_1 \rceil \ge \lceil p / k_2 \rceil$ for every pile `p`, so `canFinish(k1) => canFinish(k2)`. Since `canFinish(max(piles))` is guaranteed `true` (because `h >= n`), the search interval `[lo, hi]` always contains the minimum feasible speed, and terminates at `lo == hi`.

## K. Additional Learning Information
- **Key Takeaway:** Binary search on the answer turns an optimization problem ("minimum `k` such that...") into a yes/no feasibility check.
- **Pattern:** `P43 · Binary Search on Answer`.
- **Common Mistakes:** Using 32-bit `int` for `hours` (overflows when `mid = 1` and `piles` has large values), or using floating-point `ceil` instead of integer `(p + speed - 1) / speed`.
- **Interview Tips:** Always state the lower bound, upper bound, and monotonicity justification before coding.
- **Related Concepts:** Capacity To Ship Packages Within D Days (D16), Minimum Number of Days to Make m Bouquets (D17).
