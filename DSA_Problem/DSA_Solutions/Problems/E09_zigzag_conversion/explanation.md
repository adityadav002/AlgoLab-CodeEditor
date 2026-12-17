# E09 · Zigzag Conversion

## A. Problem Information
- **ID:** E09
- **Title:** Zigzag Conversion
- **Platform:** LeetCode (Problem 6)
- **URL:** https://leetcode.com/problems/zigzag-conversion/
- **Topic(s):** Strings, Simulation
- **Pattern:** P59 · String Simulation
- **Difficulty:** Medium (Level: Medium)

## B. Original Information from Excel
- **Approach:** Careful index bookkeeping (rows, widths, padding). Test with tiny inputs.
- **Hint / What You Learn:** Row-index simulation
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a string `s` and an integer `numRows`, arrange the characters of `s` in a zigzag pattern across `numRows` rows (moving vertically down from row `0` to `numRows - 1`, then diagonally up-right back to row `0`, repeating), and then read off the characters row by row from top to bottom.

- **Input:** `string s` ($1 \le |s| \le 1000$, English letters, `','`, `'.'`), `int numRows` ($1 \le \text{numRows} \le 1000$).
- **Output:** `string` formed by concatenating all rows from row `0` to `numRows - 1`.
- **Key Observation:** The horizontal column coordinate does not matter at all when reading row by row—only the relative order of characters within each row matters, which is preserved as we scan `s` left to right.

## D. Intuition
Instead of allocating a 2D grid with empty spaces and computing column indices, we only need `numRows` dynamic strings (one per row). As we iterate through `s`, we maintain `curRow` and a direction flag `goingDown`. Whenever `curRow` hits the top (`0`) or bottom (`numRows - 1`), we reverse direction.

## E. Optimal Approach
1. **Base Case:** If `numRows <= 1` or `numRows >= s.size()`, the zigzag has no turns (all characters are either in 1 row or 1 column), so return `s` directly.
2. **Row Buckets:** Create `vector<string> rows(numRows)`.
3. **Simulate Row Traversal:** Initialize `curRow = 0` and `goingDown = false`. For each character `c` in `s`:
   - Append `c` to `rows[curRow]`.
   - If `curRow == 0` or `curRow == numRows - 1`, flip `goingDown = !goingDown`.
   - Update `curRow += goingDown ? 1 : -1`.
4. **Concatenate:** Reserve `s.size()` bytes in `result` and append each `rows[r]` for $r = 0 \dots \text{numRows}-1$.

**Alternative (Cycle Formula):** Each zigzag cycle has length $T = 2(\text{numRows} - 1)$. Row $r$ visits indices $kT + r$ and (for $0 < r < \text{numRows}-1$) $(k+1)T - r$. Both approaches are $O(n)$ time; the row-bucket simulation uses $O(n)$ extra buffer space but is much simpler and less error-prone, while the cycle-formula approach uses $O(1)$ auxiliary space (excluding output).

## F. C++ Solution
Uses `vector<string>` row buckets and direction toggling on boundary rows `0` and `numRows - 1`, pre-reserving the final output string.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E09_zigzag_conversion/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n = |s|$. Each character is appended once to its row and copied once into `result`.
- **Auxiliary Space Complexity:** $O(n)$ for the `rows` string buffers.
- **Total Space Complexity:** $O(n)$ including the output string.

## H. Dry Run
Input: `s = "PAYPALISHIRING"`, `numRows = 3`

| Char | `curRow` before | Boundary flip? | `goingDown` | `curRow` after |
|---|---|---|---|---|
| `P` | 0 | Yes (`0`) | `true` | 1 |
| `A` | 1 | No | `true` | 2 |
| `Y` | 2 | Yes (`2`) | `false` | 1 |
| `P` | 1 | No | `false` | 0 |
| `A` | 0 | Yes (`0`) | `true` | 1 |
| `L` | 1 | No | `true` | 2 |
| `I` | 2 | Yes (`2`) | `false` | 1 |
| `S` | 1 | No | `false` | 0 |
| `H` | 0 | Yes (`0`) | `true` | 1 |
| `I` | 1 | No | `true` | 2 |
| `R` | 2 | Yes (`2`) | `false` | 1 |
| `I` | 1 | No | `false` | 0 |
| `N` | 0 | Yes (`0`) | `true` | 1 |
| `G` | 1 | No | `true` | 2 |

Rows:
- `rows[0] = "PAHN"`
- `rows[1] = "APLSIIG"`
- `rows[2] = "YIR"`

Concatenated output: `"PAHNAPLSIIGYIR"`.

## I. Edge Cases
- `numRows == 1`: Without the early return, `curRow` would increment to `1` and go out of bounds. Handled by `numRows <= 1`.
- `numRows >= s.size()`: Returns `s` immediately without allocating `numRows` empty strings.
- `s.size() == 1`: Returns `s`.

## J. Correctness Explanation
By induction on the character index $i$, `curRow` tracks the exact row index in the zigzag traversal because the vertical-down phase moves $+1$ per step from $0$ to $\text{numRows}-1$ and the diagonal-up phase moves $-1$ per step from $\text{numRows}-1$ to $0$. Since the zigzag moves strictly left-to-right in columns, characters assigned to the same row appear in increasing order of their original index $i$, so appending to `rows[curRow]` preserves the exact left-to-right row order.

## K. Additional Learning Information
- **Key Takeaway:** When simulating 2D patterns that are only read row-by-row, you rarely need to store column coordinates.
- **Pattern:** P59 · String Simulation.
- **Common Mistakes:**
  - Forgetting `numRows == 1` causes division by zero in the cycle-formula method or out-of-bounds access in the simulation.
  - Off-by-one errors when computing diagonal indices in the cycle-formula method.
- **Interview Tips:** Mention both the $O(n)$-space row simulation (clean, easy to verify) and the $O(1)$-auxiliary-space cycle-index formula ($T = 2(\text{numRows}-1)$).
