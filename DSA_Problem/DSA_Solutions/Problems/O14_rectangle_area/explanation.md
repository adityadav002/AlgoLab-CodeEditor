# O14 · Rectangle Area

## A. Problem Information
- **ID:** O14
- **Title:** Rectangle Area
- **Platform:** LeetCode (Problem 223)
- **URL:** https://leetcode.com/problems/rectangle-area/
- **Topic(s):** Math and Number Theory, Geometry
- **Pattern:** P201 · Computational Geometry
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Cross products, reduced-fraction slopes (never floats), rectangle overlap.
- **What You Learn (Hint / Learning):** Overlap geometry
- **Complexity:** O(n^2) typical
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given the coordinates of two **rectilinear** (axis-aligned) rectangles in a 2D plane:
- Rectangle A: bottom-left `(ax1, ay1)`, top-right `(ax2, ay2)`.
- Rectangle B: bottom-left `(bx1, by1)`, top-right `(bx2, by2)`.

Return the **total area** covered by the two rectangles.
Constraints: `-10^4 <= ax1 <= ax2 <= 10^4`, `-10^4 <= ay1 <= ay2 <= 10^4` (and similarly for B).

### Key Observations
- By Inclusion-Exclusion:
  $$\text{Total Area} = \text{Area}(A) + \text{Area}(B) - \text{Area}(A \cap B)$$
- Two axis-aligned rectangles overlap if and only if their x-intervals `[ax1, ax2]` and `[bx1, bx2]` overlap AND their y-intervals `[ay1, ay2]` and `[by1, by2]` overlap.

---

## D. Intuition
For two 1D intervals `[l1, r1]` and `[l2, r2]`, the intersection interval is `[max(l1, l2), min(r1, r2)]`.
- If `min(r1, r2) > max(l1, l2)`, the overlap length is `min(r1, r2) - max(l1, l2)`.
- Otherwise, they do not overlap (or touch at a single point/edge), so the overlap length is `0`.
Thus `overlapLength = max(0, min(r1, r2) - max(l1, l2))`.
Applying this independently to the x-axis and y-axis gives `overlapWidth` and `overlapHeight`, and their product is the intersection area.

---

## E. Optimal Approach
1. Compute `areaA = (ax2 - ax1) * (ay2 - ay1)` and `areaB = (bx2 - bx1) * (by2 - by1)` using `long long` to prevent any intermediate overflow.
2. Compute `overlapWidth = max(0, min(ax2, bx2) - max(ax1, bx1))`.
3. Compute `overlapHeight = max(0, min(ay2, by2) - max(ay1, by1))`.
4. Compute `overlapArea = overlapWidth * overlapHeight`.
5. Return `areaA + areaB - overlapArea`.

---

## F. C++ Solution
Uses 1D interval intersection on x and y axes and `long long` intermediate arithmetic for inclusion-exclusion.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O14_rectangle_area/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(1)$ — constant number of arithmetic and `min`/`max` operations.
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(1)$.

---

## H. Dry Run
Example: `A = (-3, 0, 3, 4)`, `B = (0, -1, 9, 2)`:
- `areaA = (3 - (-3)) * (4 - 0) = 6 * 4 = 24`.
- `areaB = (9 - 0) * (2 - (-1)) = 9 * 3 = 27`.
- `overlapWidth = max(0, min(3, 9) - max(-3, 0)) = max(0, 3 - 0) = 3`.
- `overlapHeight = max(0, min(4, 2) - max(0, -1)) = max(0, 2 - 0) = 2`.
- `overlapArea = 3 * 2 = 6`.
- Total = `24 + 27 - 6 = 45`.

---

## I. Edge Cases
- Disjoint rectangles: Either `overlapWidth` or `overlapHeight` is `0`, so `overlapArea = 0`.
- Touching along an edge or corner: `min(ax2, bx2) == max(ax1, bx1)` -> `overlapWidth = 0` -> `overlapArea = 0`.
- One rectangle completely inside the other: `overlapArea` equals the smaller rectangle's area, so total equals the larger rectangle's area.
- Degenerate rectangle (zero width or height): Area is `0`, handled cleanly.

---

## J. Correctness Explanation
By the Inclusion-Exclusion Principle for Lebesgue measure (area), $\text{Area}(A \cup B) = \text{Area}(A) + \text{Area}(B) - \text{Area}(A \cap B)$. Since $A = [ax_1, ax_2] \times [ay_1, ay_2]$ and $B = [bx_1, bx_2] \times [by_1, by_2]$ are Cartesian products, their intersection is $([ax_1, ax_2] \cap [bx_1, bx_2]) \times ([ay_1, ay_2] \cap [by_1, by_2])$, whose area is `overlapWidth * overlapHeight`.

---

## K. Additional Learning Information
- **Key Takeaway:** Axis-aligned rectangle intersection decomposes cleanly into two independent 1D interval intersections.
- **Pattern:** P201 · Computational Geometry (Rectangle Overlap).
- **Common Mistakes:** Subtracting coordinates without `max(0, ...)` when rectangles are disjoint (producing a negative width and negative height whose product is positive!).
- **Interview Tips:** Mention `max(0, ...)` explicitly and note how it handles disjoint and edge-touching cases uniformly without `if/else` branching.
- **Related Concepts:** Rectangle Overlap (LC 836), Rectangle Area II (LC 850 — sweep line for $N$ rectangles).
