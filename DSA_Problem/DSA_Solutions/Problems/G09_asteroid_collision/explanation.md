# G09 · Asteroid Collision

## A. Problem Information
- **ID:** G09
- **Title:** Asteroid Collision
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/asteroid-collision/
- **Topic(s):** Array, Stack, Simulation
- **Pattern:** P70 · Monotonic Stack
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Keep a stack with monotone values; each element is pushed/popped once. Use a sentinel to flush leftovers.
- **What You Learn (Hint/Learning):** Stack as simulation
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
We are given an array `asteroids` of integers representing asteroids in a row. For each asteroid:
- The absolute value represents its size.
- The sign represents its direction (`+` moves right, `-` moves left).
- All asteroids move at the same speed.

When two asteroids meet, the smaller one explodes. If both are the same size, both explode. Two asteroids moving in the same direction never meet. Return the state of the asteroids after all collisions.

**Constraints:**
- `2 <= asteroids.length <= 10^4`
- `-1000 <= asteroids[i] <= 1000`
- `asteroids[i] != 0`

**Key Observations:**
- A collision can **only** happen when a right-moving asteroid (`> 0`) is to the left of a left-moving asteroid (`< 0`).
- Left-moving asteroids followed by right-moving asteroids (`[-, +]`) move away from each other and never collide.

## D. Intuition
Simulate the row from left to right using a stack (a `vector<int>` works directly as both stack and return value). All surviving asteroids processed so far sit on the stack. When a new asteroid arrives:
- If it moves right (`> 0`), it cannot collide with anything to its left, so just push it.
- If it moves left (`< 0`), it collides repeatedly with any right-moving asteroids (`st.back() > 0`) at the top of the stack until either it explodes or no right-moving asteroid remains at the top.

## E. Optimal Approach
1. Initialize an empty `vector<int> st` to act as a stack of surviving asteroids.
2. For each `ast` in `asteroids`:
   - Set `alive = true`.
   - While `alive && !st.empty() && st.back() > 0 && ast < 0`:
     - If `st.back() < -ast`: the stack top is smaller and explodes (`st.pop_back()`), and `ast` continues checking.
     - Else if `st.back() == -ast`: both explode (`st.pop_back()` and `alive = false`).
     - Else (`st.back() > -ast`): `ast` explodes (`alive = false`).
   - If `alive`, push `ast` onto `st`.
3. Return `st`.

**Alternatives & Trade-offs:**
- Using `std::stack<int>` requires copying elements into a `vector<int>` at the end; using `std::vector<int>` directly as a stack avoids the extra copy.

## F. C++ Solution
Uses `std::vector<int>` as a simulation stack, resolving collisions only when `st.back() > 0` and `ast < 0`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G09_asteroid_collision/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)`. Each asteroid is pushed onto `st` at most once and popped at most once.
- **Auxiliary Space:** `O(1)` extra space beyond the output `vector<int> st` (or `O(n)` if counting the output/stack storage).
- **Total Space:** `O(n)`.

## H. Dry Run
`asteroids = [10, 2, -5]`

1. `ast = 10`: `st = [10]`
2. `ast = 2`: `st.back() = 10 > 0`, `ast = 2 > 0` -> no collision. `st = [10, 2]`
3. `ast = -5`:
   - `st.back() = 2 > 0` and `-5 < 0`: `2 < 5` -> pop `2`. `st = [10]`
   - `st.back() = 10 > 0` and `-5 < 0`: `10 > 5` -> `alive = false`.
4. Return `[10]`.

## I. Edge Cases
- **Diverging asteroids:** `[-2, -1, 1, 2]` -> no `(+ , -)` pair, all survive: `[-2, -1, 1, 2]`.
- **Mutual destruction:** `[8, -8]` -> both explode, returns `[]`.
- **Chain reaction:** `[1, 2, 3, -10]` -> `-10` destroys `3`, `2`, and `1`, leaving `[-10]`.
- **Negative followed by negative after explosion:** `[-2, 1, -1]` -> `1` and `-1` cancel, leaving `[-2]`.

## J. Correctness Explanation
**Invariant:** Before processing `asteroids[i]`, `st` contains the exact surviving asteroids from `asteroids[0..i-1]` in left-to-right order, and `st` has no right-moving asteroid followed by a left-moving asteroid (i.e., `st` has the form `[-, ..., -, +, ..., +]`).
- If `ast > 0`, appending it preserves the `[-*, +*]` form.
- If `ast < 0`, it can only collide with the trailing `+` block of `st`. It resolves collisions against the rightmost `+` elements one by one until it either explodes or eliminates all `+` elements (at which point appending `ast` extends the `-` prefix, preserving the invariant).

## K. Additional Learning Information
- **Key Takeaway:** Stacks naturally model 1D local annihilation/collision processes where elements only interact with their nearest surviving neighbor.
- **Pattern:** Stack Simulation (`P70 · Monotonic Stack`).
- **Common Mistakes:**
  - Checking `st.back() * ast < 0` (wrongly collides `[-, +]` pairs that move *away* from each other).
  - Forgetting to break out of the `while` loop when `ast` explodes or both explode.
- **Interview Tips:** Explicitly state why `[-, +]` never collides while `[+, -]` always does.
- **Related Concepts:** Valid Parentheses, Car Fleet, Remove All Adjacent Duplicates in String.
