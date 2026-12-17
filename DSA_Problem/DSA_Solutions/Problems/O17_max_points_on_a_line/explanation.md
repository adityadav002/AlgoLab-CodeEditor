# Max Points on a Line

## A. Problem Information
- **ID:** O17
- **Title:** Max Points on a Line
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/max-points-on-a-line/
- **Topic(s):** Math and Number Theory, Computational Geometry, Hash Table
- **Pattern:** P201 · Computational Geometry
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Cross products, reduced-fraction slopes (never floats), rectangle overlap.
- **What You Learn (Hint/Learning):** Reduced slopes, not floats
- **Complexity:** O(n^2) typical
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an array `points` where `points[i] = [x_i, y_i]` represents a point on the 2D X-Y plane, return the maximum number of points that lie on the same straight line.

- **Input:** `vector<vector<int>>& points` with $1 \le n \le 300$, $-10^4 \le x_i, y_i \le 10^4$, and all points unique.
- **Output:** An integer representing the maximum number of collinear points.
- **Key Observations:**
  - Any single point forms a line of size 1; any two distinct points define a unique line.
  - Comparing slopes using floating-point division (`double`) can fail due to precision errors on nearly-equal slopes or division by zero for vertical lines.
  - A line through a fixed anchor point $P_i$ is uniquely determined by the canonical reduced direction vector $(dx, dy)$ where $\gcd(|dx|, |dy|) = 1$ and sign is normalized.

## D. Intuition
If we fix one point $P_i$ as an anchor, every other point $P_j$ ($j > i$) lies on a specific ray/line passing through $P_i$. Two points $P_j$ and $P_k$ are collinear with $P_i$ if and only if the vectors $\vec{P_i P_j}$ and $\vec{P_i P_k}$ have the same normalized reduced slope. By counting how many points share each reduced slope from $P_i$ in a hash map, we find the largest line passing through $P_i$. Repeating this for all anchors $i$ gives the global maximum.

## E. Optimal Approach
1. If $n \le 2$, return $n$ immediately.
2. Iterate anchor index $i$ from $0$ to $n - 1$ (with early termination if $n - i \le \text{best}$).
3. Maintain a hash map `slopeCount` mapping a canonical 64-bit slope key to its frequency.
4. For each $j > i$:
   - Compute $dx = x_j - x_i$ and $dy = y_j - y_i$.
   - Handle axis-aligned cases: if $dx = 0$, normalize to $(0, 1)$; if $dy = 0$, normalize to $(1, 0)$.
   - Otherwise, enforce $dx > 0$ (negating both $dx, dy$ if $dx < 0$), then divide both by $g = \gcd(dx, |dy|)$.
   - Pack $(dy, dx)$ into a 64-bit integer `(int64_t(dy) << 32) | uint32_t(dx)` and increment its count in `slopeCount`.
5. Update `best = max(best, localMax + 1)` (the `+ 1` accounts for the anchor point $P_i$ itself).

**Alternative / Trade-off:**
- Checking every triple $(i, j, k)$ using cross products $(x_j - x_i)(y_k - y_i) = (y_j - y_i)(x_k - x_i)$ avoids hashing and GCDs, but takes $O(n^3)$ time. Reduced-fraction slopes with a hash map achieve $O(n^2)$ time.

## F. C++ Solution
- Uses `std::gcd` from `<numeric>` to reduce $(dx, dy)$ to coprime integers and packs them into a 64-bit key for an `unordered_map<long long, int>`, avoiding floating-point arithmetic completely.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O17_max_points_on_a_line/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n^2 \log(\max(|x|, |y|)))$ worst-case due to `std::gcd` inside the double loop, which is $O(n^2)$ typical since coordinates are bounded by $10^4$ ($\log_2(2 \cdot 10^4) \approx 15$).
- **Auxiliary Space Complexity:** $O(n)$ for the `slopeCount` hash map cleared at each anchor $i$.
- **Total Space Complexity:** $O(n)$ (excluding the input array).

## H. Dry Run
Input: `points = [[1,1], [3,2], [5,3], [4,1], [2,3], [1,4]]`
- Anchor $i = 0$ (`[1,1]`):
  - $j = 1$ (`[3,2]`): $dx=2, dy=1 \implies (2,1)$, count = 1
  - $j = 2$ (`[5,3]`): $dx=4, dy=2 \implies \gcd=2 \implies (2,1)$, count = 2
  - $j = 3$ (`[4,1]`): $dx=3, dy=0 \implies (1,0)$, count = 1
  - $j = 4$ (`[2,3]`): $dx=1, dy=2 \implies (1,2)$, count = 1
  - $j = 5$ (`[1,4]`): $dx=0, dy=3 \implies (0,1)$, count = 1
  - `localMax` = 2, `best = 2 + 1 = 3`.
- Anchor $i = 1$ (`[3,2]`):
  - $j = 2$ (`[5,3]`): $(2,1)$, count = 1
  - $j = 3$ (`[4,1]`): $(1,-1)$, count = 1
  - $j = 4$ (`[2,3]`): $dx=-1, dy=1 \implies (1,-1)$, count = 2
  - $j = 5$ (`[1,4]`): $dx=-2, dy=2 \implies (1,-1)$, count = 3
  - `localMax` = 3, `best = 3 + 1 = 4`.
- Remaining anchors cannot exceed 4 (`n - 2 = 4 <= 4`), loop terminates. Return `4`.

## I. Edge Cases
- **Single point ($n = 1$):** Returns `1`.
- **Two points ($n = 2$):** Returns `2`.
- **Vertical lines ($dx = 0$):** Handled explicitly by mapping to `(0, 1)`, avoiding division by zero.
- **Horizontal lines ($dy = 0$):** Handled explicitly by mapping to `(1, 0)`.
- **Negative coordinates / opposite directions:** Enforcing $dx > 0$ ensures $(dx, dy)$ and $(-dx, -dy)$ map to the same canonical key.

## J. Correctness Explanation
Two points $P_j, P_k$ lie on the same line through $P_i$ if and only if $(x_j - x_i)(y_k - y_i) = (y_j - y_i)(x_k - x_i)$. Because all points in the input are distinct, $(dx, dy) \ne (0, 0)$. Dividing by $\gcd(|dx|, |dy|)$ and normalizing the sign produces a unique canonical representative for the equivalence class of proportional vectors. Thus, two points share a key in `slopeCount` if and only if they are collinear with $P_i$.

## K. Additional Learning Information
- **Key Takeaway:** Never use floating-point numbers for geometric slope comparisons; use reduced integer fractions `(dx / gcd, dy / gcd)` or integer cross products.
- **Pattern:** Computational Geometry (Canonical Direction / Slope Hashing).
- **Common Mistakes:**
  - Using `double` for `dy / dx`, causing precision collisions or division-by-zero crashes.
  - Forgetting to normalize signs (e.g., treating `(-1, 2)` and `(1, -2)` as different slopes).
  - Packing `dy` and `dx` into a 64-bit integer without casting `dx` to `unsigned int` (negative `dx` would sign-extend and overwrite the upper 32 bits!).
- **Interview Tips:** Mention both the $O(n^2)$ slope-hashing approach and the $O(n^3)$ cross-product approach, and explain why `unsigned int` masking is needed when bit-packing signed 32-bit integers.
- **Related Concepts:** Collinearity via cross product, `std::gcd`, 2D computational geometry.
